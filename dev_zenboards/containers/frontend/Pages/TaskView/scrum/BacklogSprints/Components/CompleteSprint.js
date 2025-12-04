import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Input, Span, Text } from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import ReactModalFormik from '@ZBComponents/Modal/ReactFormikModal';
import Select from 'react-select';
import { ZBInput } from '../../../../../../../../assets/scss/chakra';
import { useDispatch } from 'react-redux';
import { completeSprint } from '@ZBRedux/slices/BoardSlice/sprints/sprints';
import { getBoard } from '@ZBRedux/slices/BoardSlice/BoardSlice';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';

const CompleteSprintForm = ({ completeSprintOptions }) => {
    const { values, setFieldValue } = useFormikContext();

    return (
        <Flex direction="column" gap={4}>
            <Flex direction="column" gap={2} className='zenboards-complete-sprint-form'>
                <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >
                    {__('Move open work items to', 'zenboards')}
                    <Span color="red">*</Span>
                </Text>

                <Select
                    className='zenboards-select'
                    classNamePrefix='zenboards-select'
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
                        {__('Sprint name ', 'zenboards')}
                        <Span color="red">*</Span>
                    </Text>
                    <Field
                        as={Input}
                        {...ZBInput}
                        name="title"
                        placeholder={__('Enter sprint name', 'zenboards')}
                        required
                    />
                </Flex>
            )}
        </Flex>
    )
}

const CompleteSprint = ({ isOpen, onClose, completeSprintOptions, getInitialValues, currentBoard, currentSprint }) => {
    const dispatch = useDispatch();

    return (
        <ReactModalFormik
            onRequestClose={onClose}
            isOpen={isOpen}
            title={__('Complete Sprint', 'zenboards')}
            submitButtonLabel={__('Complete', 'zenboards')}
            isEnabledFooter={true}
            isLargeAvailable={false}
            isEnabledResize={false}
            size='small'
            formik={{
                initialValues: getInitialValues(),
                onSubmit: (values, { setSubmitting }) => {
                    if (!values.move_cards) {
                        dispatch(showNotification({
                            message: __('Please select where to move cards', 'zenboards'),
                            isShow: true,
                            type: 'error'
                        }));
                        setSubmitting(false);
                        return;
                    }

                    if (values.move_cards === 'new_sprint' && !values?.title) {
                        dispatch(showNotification({
                            message: __('Sprint title is required', 'zenboards'),
                            isShow: true,
                            type: 'error'
                        }));
                        setSubmitting(false);
                        return;
                    }

                    const params = {
                        move_cards: values.move_cards,
                        board_id: currentBoard?.id,
                        current_sprint_id: currentSprint?.id
                    }

                    if (values.move_cards === 'new_sprint') {
                        params.new_sprint_title = values.title;
                    }

                    if (values.move_cards !== 'new_sprint' && values.move_cards !== 'backlog') {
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
            <CompleteSprintForm completeSprintOptions={completeSprintOptions} />
        </ReactModalFormik>
    );
};

export default CompleteSprint;
