import React from 'react';
import { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Input, Span, Text, Textarea } from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import { ZBInput, ZBTextarea } from '../../../../../../../../assets/scss/chakra';
// import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Select from 'react-select';

import { useState } from 'react';
import DateTimePicker from '@ZBComponents/DateTimePicker';
import moment from "moment";

import './styles.scss';

const weekOptions = [
    {
        label: __("1 Week", "zenboards"),
        value: '1'
    },
    {
        label: __("2 Weeks", "zenboards"),
        value: '2'
    },
    {
        label: __("3 Weeks", "zenboards"),
        value: '3'
    },
    {
        label: __("4 Weeks", "zenboards"),
        value: '4'
    },
    {
        label: __("Custom", "zenboards"),
        value: 'custom'
    },
]

export const getDateAfterWeeks = (weeks = '1', date = new Date()) => {
    return moment(date).add(parseInt(weeks), "weeks").toDate();
};

const getLocalTime = () => {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
};

export const mergeDateAndTime = (date="", time = "") => {
    const d = new Date(date);
    const [hours, minutes] = time?.split(":");
    d.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    const iso = d?.toISOString();
    return iso.slice(0, 10) + " " + iso.slice(11, 16);
};


const FormInner = ({ completeSprintOptions , isNew}) => {
    const { values, setFieldValue } = useFormikContext();
    const [dateTime, setDateTime] = useState({ 
        duration: '1', 
        startDate: new Date(),
        startTime: getLocalTime(), 
        endDate: getDateAfterWeeks(1), 
        endTime: getLocalTime(),
    });
    
    const dateAccodingToweek = (week) => {
        if(week === 'custom') {
            setDateTime({
                ...dateTime,
                duration: week,
            })
        } else {
            setDateTime({
                ...dateTime,
                duration: week,
                endDate: getDateAfterWeeks(week),
            })
        }
    }
    
    useEffect(() => {
        if(dateTime.startDate) setFieldValue("start_date", mergeDateAndTime(dateTime.startDate, dateTime.startTime));
        if(dateTime.endDate) setFieldValue("end_date", mergeDateAndTime(dateTime.endDate, dateTime.endTime))
    }, [dateTime, isNew])

    return values.is_active ? (
        <CompleteSprintForm setFieldValue={setFieldValue} completeSprintOptions={completeSprintOptions} values={values} />
    ): (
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
                        onChange={(option) => dateAccodingToweek(option.value)}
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
                            primaryColor={"white"} 
                            value={dateTime.startDate} 
                            onChange={(newValue) => {
                                if(dateTime.duration === 'custom') {
                                    setDateTime({
                                        ...dateTime,
                                        startDate: new Date(newValue.startDate)
                                    })
                                } else if(newValue.startDate) {
                                    setDateTime({
                                        ...dateTime,
                                        startDate: new Date(newValue.startDate),
                                        endDate: getDateAfterWeeks(dateTime.duration, newValue.startDate),
                                    })
                                }
                            }} 
                            showShortcuts={true} 
                        />
                        <Input
                            type='time'
                            value={dateTime.startTime}
                            width={'40%'}
                            onChange={(e) => {
                                if(dateTime.duration === 'custom') {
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
                            primaryColor={"white"} 
                            value={dateTime.endDate} 
                            onChange={(newValue) => {
                                if(newValue.endDate) {
                                    setDateTime({
                                        ...dateTime,
                                        endDate: new Date(newValue.endDate)
                                    })
                                }
                            }} 
                            showShortcuts={true} 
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
    );
};

const CompleteSprintForm = ({ setFieldValue, completeSprintOptions, values }) => {
    return (
        <Flex direction="column" gap={4} height="200px">
            <Flex direction="column" gap={2} className='zenboards-complete-sprint-form'>
                <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >
                    {__('Move open work items to', 'zenboards')}
                    <Span color="red">*</Span>
                </Text>

                <Select
                    className='zenboards-select '
                    classNamePrefix='zenboards-select'
                    isSearchable
                    isClearable
                    options={completeSprintOptions}
                    onChange={(option) => {
                        setFieldValue('move_cards', option.value);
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

export default FormInner;