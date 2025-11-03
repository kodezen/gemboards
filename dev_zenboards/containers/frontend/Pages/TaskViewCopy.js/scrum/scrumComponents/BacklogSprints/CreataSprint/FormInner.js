import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Input, Span, Text, Textarea } from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import { ZBInput, ZBTextarea } from '../../../../../../../../../assets/scss/chakra';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const FormInner = () => {
    const { setFieldValue, values } = useFormikContext();

    return (
        <Flex direction="column" gap={4} >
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

            <Flex justifyContent="space-between" gap={3}>
                <Flex direction="column" gap={2}>
                    <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >
                        {__('Start date ', 'zenboards')}
                        <Span color="red">*</Span>
                    </Text>
                    <Field name="start_date">
                        {({ field, form }) => (
                            <DatePicker
                                {...ZBInput}
                                selected={field.value}
                                onChange={(date) => form.setFieldValue('start_date', date)}
                                showTimeSelect
                                dateFormat="yyyy-MM-dd h:mm aa"
                                customInput={<Input />}
                                placeholderText={__('Enter start date', 'zenboards')}
                            />
                        )}
                    </Field>
                </Flex>
                <Flex direction="column" gap={2}>
                    <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >
                        {__('End date ', 'zenboards')}
                        <Span color="red">*</Span>
                    </Text>
                    <Field name="end_date">
                        {({ field, form }) => (
                            <DatePicker
                                {...ZBInput}
                                selected={field.value}
                                onChange={(date) => form.setFieldValue('end_date', date)}
                                showTimeSelect
                                dateFormat="yyyy-MM-dd h:mm aa"
                                customInput={<Input />}
                                placeholderText={__('Enter end date', 'zenboards')}
                            />
                        )}
                    </Field>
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

export default FormInner;