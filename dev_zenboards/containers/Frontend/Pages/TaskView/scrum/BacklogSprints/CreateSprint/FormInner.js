import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Input, Span, Text, Textarea } from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import { ZBInput, ZBTextarea } from '../../../../../../../../assets/scss/chakra';
// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';
import Select from 'react-select';
import { getCurrentDateTime } from '@ZBUtils/helper';

import './styles.scss';

const FormInner = ({ completeSprintOptions , isNew}) => {
    const { values, setFieldValue } = useFormikContext();

    return values.is_active ? (
        <CompleteSprintForm setFieldValue={setFieldValue} completeSprintOptions={completeSprintOptions} values={values} />
    ): (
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

            <Flex justifyContent="space-between" gap={4}>
                <Flex direction="column" gap={2} width="50%" position="relative">
                    <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >
                        {__('Start date ', 'zenboards')}
                        <Span color="red">*</Span>
                    </Text>
                    {/* <Field name="start_date">
                        {({ field, form }) => (
                            <DatePicker
                                {...ZBInput}
                                selected={field.value}
                                onChange={(date) => form.setFieldValue('start_date', date)}
                                showTimeSelect
                                readOnly={!isNew}
                                value={!isNew ? getCurrentDateTime(new Date()) : field.value}
                                dateFormat="yyyy-MM-dd h:mm aa"
                                customInput={<Input />}
                                placeholderText={__('Enter start date', 'zenboards')}
                            />
                        )}
                    </Field> */}
                </Flex>

                <Flex direction="column" gap={2} width="50%" position="relative">
                    <Text as="label" m={0} fontSize="0.875rem" fontWeight="500" >
                        {__('End date ', 'zenboards')}
                        <Span color="red">*</Span>
                    </Text>

                    {/* <Field name="end_date">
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
                    </Field> */}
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