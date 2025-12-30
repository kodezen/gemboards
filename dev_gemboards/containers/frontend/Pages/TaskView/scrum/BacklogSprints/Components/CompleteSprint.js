import React, { useMemo } from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Input, Span, Text } from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import ReactModalFormik from '@GemBoardsComponents/Modal/ReactFormikModal';
import Select from 'react-select';
import { ZBInput } from '../../../../../../../../assets/scss/chakra';
import { useDispatch } from 'react-redux';
import { completeSprint } from '@GemBoardsRedux/slices/BoardSlice/sprints/sprints';
import { getBoard } from '@GemBoardsRedux/slices/BoardSlice/BoardSlice';
import { showNotification } from '@GemBoardsRedux/slices/notificationSlice/notificationSlice';

const CompleteSprintForm = ({ completeSprintOptions }) => {
    const { values, setFieldValue } = useFormikContext();

    return (
        <Flex direction="column" gap={4}>
            <Flex direction="column" gap={2} className='gemboards-complete-sprint-form'>
                <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >
                    {__('Move open work items to', 'gemboards')}
                    <Span color="red">*</Span>
                </Text>

                <Select
                    className='gemboards-select'
                    classNamePrefix='gemboards-select'
                    isSearchable
                    isClearable
                    options={completeSprintOptions}
                    value={completeSprintOptions.find(op => op.value === values.move_cards)}
                    onChange={(option) => {
                        setFieldValue('move_cards', option ? option.value : '');
                    }}
                />
            </Flex>

            {values.move_cards === 'new_sprint' && (
                <Flex direction="column" gap={2}>
                    <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >
                        {__('Sprint name ', 'gemboards')}
                        <Span color="red">*</Span>
                    </Text>
                    <Field
                        as={Input}
                        {...ZBInput}
                        name="title"
                        placeholder={__('Enter sprint name', 'gemboards')}
                        required
                    />
                </Flex>
            )}
        </Flex>
    )
}

const CompleteSprint = ({ isOpen, onClose, completeSprintOptions, getInitialValues, currentBoard, currentSprint }) => {
    const dispatch = useDispatch();
    const hasOpenCards = useMemo(() => {
        if (!currentBoard?.columns || !currentSprint?.id) return false;

        const completedColumnId = Number(currentBoard.completed_column_id);

        return currentBoard.columns.some(column => {
            if (Number(column.id) === completedColumnId) return false;

            return column.cards?.some(card =>
                Number(card.sprint_id) === Number(currentSprint.id)
            );
        });
    }, [currentBoard, currentSprint]);

    return (
        <ReactModalFormik
            onRequestClose={onClose}
            isOpen={isOpen}
            title={__('Complete Sprint', 'gemboards')}
            submitButtonLabel={__('Complete', 'gemboards')}
            isEnabledFooter={true}
            isLargeAvailable={false}
            isEnabledResize={false}
            size='small'
            formik={{
                initialValues: getInitialValues(),
                onSubmit: (values, { setSubmitting }) => {
                    if (hasOpenCards) {
                        if (!values.move_cards) {
                            dispatch(showNotification({
                                message: __('Please select where to move cards', 'gemboards'),
                                isShow: true,
                                type: 'error'
                            }));
                            setSubmitting(false);
                            return;
                        }

                        if (values.move_cards === 'new_sprint' && !values?.title) {
                            dispatch(showNotification({
                                message: __('Sprint title is required', 'gemboards'),
                                isShow: true,
                                type: 'error'
                            }));
                            setSubmitting(false);
                            return;
                        }
                    }

                    const params = {
                        move_cards: hasOpenCards ? values.move_cards : 'none',
                        board_id: currentBoard?.id,
                        current_sprint_id: currentSprint?.id
                    }

                    if (hasOpenCards && values.move_cards === 'new_sprint') {
                        params.new_sprint_title = values.title;
                    }

                    if (hasOpenCards && values.move_cards !== 'new_sprint' && values.move_cards !== 'backlog') {
                        params.sprint_id = values.move_cards;
                        params.move_cards = 'existence_sprint';
                    }

                    dispatch(completeSprint(params))
                        .then(() => {
                            dispatch(getBoard(currentBoard?.id));
                        })
                        .finally(() => {
                            onClose();
                            setSubmitting(false);
                        })
                },
            }}
            suffix='complete-sprint'
        >
            {hasOpenCards ? (
                <CompleteSprintForm completeSprintOptions={completeSprintOptions} />
            ) : (
                <Text fontSize="14px" fontWeight="500" color="var(--gemboards-font-black)" textAlign="center">
                    {__('All work items in this sprint are already completed. Click "Complete" to finish the sprint.', 'gemboards')}
                </Text>
            )}
        </ReactModalFormik>
    );
};

export default CompleteSprint;
