import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Input, Span, Text, Textarea } from '@chakra-ui/react';
import { Field } from 'formik';
import ReactModalFormik from '@GemBoardsComponents/Modal/ReactFormikModal';
import Select from 'react-select';
import DateTimePicker from '@GemBoardsComponents/DateTimePicker';
import { commonInput, ZBInput, ZBTextarea } from '../../../../../../../../assets/scss/chakra';
import { useDispatch } from 'react-redux';
import { showNotification } from '@GemBoardsRedux/slices/notificationSlice/notificationSlice';
import { formatDateTime, getDateAfterWeeks, weekOptions } from '../helper';
import { createSprint } from '@GemBoardsRedux/slices/BoardSlice/sprints/sprints';

const CreateSprint = ({ isOpen, onClose, getInitialValues, dateTime, setDateTime, dateAccordingToWeek }) => {
    const dispatch = useDispatch();

    const onSubmitHandler = (values, { setSubmitting }) => {
        const formattedStart = formatDateTime(dateTime?.startDate, dateTime?.startTime);
        const formattedEnd = formatDateTime(dateTime?.endDate, dateTime?.endTime);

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

        const payload = {
            ...values,
            start_date: formattedStart,
            end_date: formattedEnd
        };

        dispatch(createSprint(payload)).finally(() => {
            onClose();
            setSubmitting(false);
        });
    }

    return (
        <ReactModalFormik
            onRequestClose={onClose}
            isOpen={isOpen}
            title={__('Create Sprint', 'gemboards')}
            submitButtonLabel={__('Create', 'gemboards')}
            isEnabledFooter={true}
            isLargeAvailable={false}
            isEnabledResize={false}
            size='small'
            formik={{
                initialValues: getInitialValues(),
                onSubmit: onSubmitHandler,
            }}
            suffix='create-sprint'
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

                <Flex flexDirection={'column'} gap={4} >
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
                                    const val = e.target.value;
                                    if (dateTime.duration === 'custom') {
                                        setDateTime({ ...dateTime, startTime: val })
                                    } else {
                                        setDateTime({ ...dateTime, startTime: val, endTime: val })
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

export default CreateSprint;
