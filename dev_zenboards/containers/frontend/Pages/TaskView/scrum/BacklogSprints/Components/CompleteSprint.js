import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Input, Span, Text } from '@chakra-ui/react';
import { Field } from 'formik';
import ReactModalFormik from '@ZBComponents/Modal/ReactFormikModal';
import Select from 'react-select';
import { ZBInput } from '../../../../../../../../assets/scss/chakra';
import { useDispatch } from 'react-redux';

const CompleteSprint = ({ isOpen, onClose, completeSprintOptions, getInitialValues }) => {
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
                    if (!values?.title) {
                        dispatch(showNotification({
                            message: __('Sprint title is required', 'zenboards'),
                            isShow: true,
                            type: 'error'
                        }));
                        return;
                    };

                    if (!values?.start_date || !values?.end_date) {
                        dispatch(showNotification({
                            message: __('Start and end date is required', 'zenboards'),
                            isShow: true,
                            type: 'error'
                        }));
                        return;
                    };

                    if (values.move_cards) {
                        const params = {
                            move_cards: values.move_cards,
                            board_id: currentBoard?.id,
                            current_sprint_id: currentSprint?.id
                        }

                        if (values.move_cards === 'new_sprint') params.new_sprint_title = values.title;
                        if (!isNaN(values.move_cards)) {
                            params.sprint_id = values.move_cards;
                            params.move_cards = 'existence_sprint';
                        };

                        dispatch(completeSprint(params))
                            .finally(() => {
                                if (values.move_cards === 'new_sprint') dispatch(getBoard(currentBoard?.id));
                                onClose();
                                setSubmitting(false);
                            })
                        return;
                    }

                    if (values?.id && !values?.is_active && !values?.is_completed) {
                        if (!currentSprint?.cards?.length) {
                            dispatch(showNotification({
                                message: __('Sprint must have at least one card', 'zenboards'),
                                isShow: true,
                                type: 'error'
                            }));
                            return;
                        }
                        dispatch(startSprint(values))
                            .then(() => dispatch(getBoard(currentBoard?.id)))
                            .finally(() => {
                                onClose();
                                setSubmitting(false);
                            });
                        return;
                    }

                    dispatch(createSprint(values))
                        .finally(() => {
                            onClose();
                            setSubmitting(false);
                        });
                },
            }}
            suffix='complete-sprint'
        >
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
                        onChange={(option) => {
                            setFieldValue('move_cards', option.value);
                        }}
                    />
                </Flex>
                {/* {values.move_cards === 'new_sprint' && ( */}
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
                {/* )} */}
            </Flex>
        </ReactModalFormik>
    );
};

export default CompleteSprint;
