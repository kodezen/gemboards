import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Input, Span, Text, Textarea } from '@chakra-ui/react';
import { Field } from 'formik';
import ReactModalFormik from '@GemBoardsComponents/Modal/ReactFormikModal';
import Select from 'react-select';
import DateTimePicker from '@GemBoardsComponents/DateTimePicker';
import { commonInput } from '../../../../../../../../assets/scss/chakra';
import { useDispatch } from 'react-redux';
import { showNotification } from '@GemBoardsRedux/slices/notificationSlice/notificationSlice';
import { formatDateTime, getDateAfterWeeks, weekOptions } from '../helper';
import { startSprint } from '@GemBoardsRedux/slices/BoardSlice/sprints/sprints';
import { getBoard } from '@GemBoardsRedux/slices/BoardSlice/BoardSlice';

const StartSprint = ({ isOpen, onClose, currentBoard, currentSprint, getInitialValues, dateTime, setDateTime, dateAccordingToWeek }) => {
    const dispatch = useDispatch();

    const onSubmitHandler = (values, { setSubmitting }) => {
        if (!values?.title) {
            dispatch(showNotification({
                message: __('Sprint title is required', 'gemboards'),
                isShow: true,
                type: 'error'
            }));
            setSubmitting(false);
            return;
        }

        if (!dateTime?.startDate || !dateTime?.endDate) {
            dispatch(showNotification({
                message: __('Start and end date is required', 'gemboards'),
                isShow: true,
                type: 'error'
            }));
            setSubmitting(false);
            return;
        }

        if (!currentSprint?.cards?.length) {
            dispatch(showNotification({
                message: __('Sprint must have at least one card', 'gemboards'),
                isShow: true,
                type: 'error'
            }));
            setSubmitting(false);
            return;
        }

        const formattedStart = formatDateTime(dateTime?.startDate, dateTime?.startTime);
        const formattedEnd = formatDateTime(dateTime?.endDate, dateTime?.endTime);

        const payload = {
            ...values,
            start_date: formattedStart,
            end_date: formattedEnd,
        };

        dispatch(startSprint(payload))
            .then(() => dispatch(getBoard(currentBoard?.id)))
            .finally(() => {
                onClose();
                setSubmitting(false);
            });
    }

    return (
        <ReactModalFormik
            onRequestClose={onClose}
            isOpen={isOpen}
            title={__('Start Sprint', 'gemboards')}
            submitButtonLabel={__('Start', 'gemboards')}
            isEnabledFooter={true}
            isLargeAvailable={false}
            isEnabledResize={false}
            size='small'
            formik={{
                initialValues: {...getInitialValues(), is_active: true},
                onSubmit: onSubmitHandler,
            }}
            suffix='start-sprint'
        >
            <Flex direction="column" gap={6}>
                <Flex width={'100%'} gap="16px">
                    <Flex width={'calc(100% - 24px)'} direction="column" gap={2}>
                        <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >
                            {__('Sprint name ', 'gemboards')}
                            <Span color="red">*</Span>
                        </Text>
                        <Field
                            as={Input}
                            {...commonInput}
                            name="title"
                            placeholder={__('Enter sprint name', 'gemboards')}
                            required
                        />
                    </Flex>
                    
                    <Flex width={'40%'} direction="column" gap={2}>
                        <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >
                            {__('Duration ', 'gemboards')}
                            <Span color="red">*</Span>
                        </Text>
                        <Select
                            className='gemboards-select gemboards-select--full-width'
                            classNamePrefix='gemboards-select'
                            options={weekOptions}
                            value={weekOptions.find(item => item.value === dateTime.duration)}
                            onChange={(option) => dateAccordingToWeek(option.value)}
                        />
                    </Flex>
                </Flex>

                <Flex flexDirection={'column'} gap={4}>
                    <Flex direction="column" gap={2} position="relative">
                        <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >
                            {__('Start date ', 'gemboards')}
                            <Span color="red">*</Span>
                        </Text>
                        <Flex alignItems={'center'} gap="16px">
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
                            {__('End date ', 'gemboards')}
                            <Span color="red">*</Span>
                        </Text>
                        <Flex alignItems={'center'} gap="16px">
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
                    <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >{__('Goal', 'gemboards')}</Text>
                    <Field
                        as={Textarea}
                        {...commonInput}
                        name="goal"
                        placeholder={__('Enter goal', 'gemboards')}
                    />
                </Flex>
            </Flex>
        </ReactModalFormik>
    );
};

export default StartSprint;
