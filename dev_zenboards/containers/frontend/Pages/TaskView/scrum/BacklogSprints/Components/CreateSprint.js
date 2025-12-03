import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Input, Span, Text, Textarea } from '@chakra-ui/react';
import { Field } from 'formik';
import ReactModalFormik from '@ZBComponents/Modal/ReactFormikModal';
import Select from 'react-select';
import DateTimePicker from '@ZBComponents/DateTimePicker';
import { ZBInput, ZBTextarea } from '../../../../../../../../assets/scss/chakra';
import { useDispatch } from 'react-redux';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';
import { getDateAfterWeeks, weekOptions } from '../helper';

const CreateSprint = ({ isOpen, onClose, currentBoard, getInitialValues, dateTime, setDateTime }) => {
    const dispatch = useDispatch();
    return (
        <ReactModalFormik
            onRequestClose={onClose}
            isOpen={isOpen}
            title={__('Create Sprint', 'zenboards')}
            submitButtonLabel={__('Create', 'zenboards')}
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
            suffix='create-sprint'
        >
            <Flex direction="column" gap={4}>
                <Flex width={'100%'} gap={'20px'}>
                    <Flex width={'calc(100% - 24px)'} direction="column" gap={2}>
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
                    <Flex width={'40%'} direction="column" gap={2}>
                        <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >
                            {__('Duration', 'zenboards')}
                            <Span color="red">*</Span>
                        </Text>
                        <Select
                            className='zenboards-select zenboards-select--full-width'
                            classNamePrefix='zenboards-select'
                            options={weekOptions}
                            value={weekOptions.find(item => item.value === dateTime.duration)}
                            onChange={(option) => dateAccordingTowEeek(option.value)}
                        />
                    </Flex>
                </Flex>

                <Flex flexDirection={'column'} gap={4} >
                    <Flex direction="column" gap={2} position="relative">
                        <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >
                            {__('Start date', 'zenboards')}
                            <Span color="red">*</Span>
                        </Text>
                        <Flex alignItems={'center'} gap={'20px'}>
                            <DateTimePicker
                                primaryColor={"blue"}
                                value={dateTime.startDate}
                                onChange={(newValue) => {
                                    if (dateTime.duration === 'custom') {
                                        setDateTime({
                                            ...dateTime,
                                            startDate: new Date(newValue.startDate)
                                        })
                                    } else if (newValue.startDate) {
                                        setDateTime({
                                            ...dateTime,
                                            startDate: new Date(newValue.startDate),
                                            endDate: getDateAfterWeeks(dateTime.duration, newValue.startDate),
                                        })
                                    }
                                }}
                            />
                            <Input
                                type='time'
                                value={dateTime.startTime}
                                width={'40%'}
                                onChange={(e) => {
                                    if (dateTime.duration === 'custom') {
                                        setDateTime({
                                            ...dateTime,
                                            startTime: e.target.value
                                        })
                                    } else {
                                        setDateTime({
                                            ...dateTime,
                                            startTime: e.target.value,
                                            endTime: e.target.value,
                                        })
                                    }
                                }}
                            />
                        </Flex>
                    </Flex>

                    <Flex direction="column" gap={2} position="relative">
                        <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >
                            {__('End date ', 'zenboards')}
                            <Span color="red">*</Span>
                        </Text>
                        <Flex alignItems={'center'} gap={'20px'}>
                            <DateTimePicker
                                primaryColor={"blue"}
                                value={dateTime.endDate}
                                onChange={(newValue) => {
                                    if (newValue.endDate) {
                                        setDateTime({
                                            ...dateTime,
                                            endDate: new Date(newValue.endDate)
                                        })
                                    }
                                }}
                                isDisabled={dateTime.duration !== 'custom'}
                            />
                            <Input
                                type='time'
                                value={dateTime.endTime}
                                disabled={dateTime.duration !== 'custom'}
                                width={'40%'}
                                onChange={(e) => {
                                    setDateTime({
                                        ...dateTime,
                                        endTime: e.target.value,
                                    })
                                }}
                            />
                        </Flex>
                    </Flex>
                </Flex>

                <Flex direction="column" gap={2}>
                    <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >{__('Goal', 'zenboards')}</Text>
                    <Field
                        as={Textarea}
                        {...ZBTextarea}
                        name="goal"
                        placeholder={__('Enter goal', 'zenboards')}
                    />
                </Flex>
            </Flex>
        </ReactModalFormik>
    );
};

export default CreateSprint;