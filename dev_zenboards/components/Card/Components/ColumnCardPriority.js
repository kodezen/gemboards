import React from 'react';
import { __ } from '@wordpress/i18n';
import Select from 'react-select';
import { IoFlagSharp } from 'react-icons/io5';
import { useFormikContext } from 'formik';
import { Flex, Icon, Text } from '@chakra-ui/react';

const ColumnCardPriority = ({ priorityOptions, priorityValue, isListTab }) => {
    const { values, setFieldValue } = useFormikContext();

    return (
        <Select
            name="priority"
            options={priorityOptions}
            placeholder={
                <>
                    {priorityOptions.find(opt => opt.value === priorityValue)?.label || (
                        <Flex alignItems="center" gap={1} border={!isListTab ? "1px solid var(--zenboards-border-color)" : ""} padding={!isListTab ? "4px" : "0"}>
                            <Icon as={IoFlagSharp} boxSize="16px" />
                            {isListTab &&
                                <Text fontWeight="500" color="var(--zenboards-font-black)">
                                    {__('Select Priority', 'zenboards')}
                                </Text>
                            }
                        </Flex>
                    )}
                </>
            }
            classNamePrefix="zenboards-select"
            className={`zenboards-select zenboards-select--task-column-priority ${!isListTab ? "zenboards-select--task-column-priority-grid" : null}`}
            value={
                priorityOptions.find(
                    opt =>
                        opt.value === values?.priority?.slug ||
                        opt.value === values?.priority
                ) || null
            }
            onChange={(selected) => {
                const currentValue = values?.priority?.slug || values?.priority;
                if (selected?.value === currentValue) {
                    setFieldValue("priority", "");
                } else {
                    setFieldValue("priority", selected?.value || "");
                }
            }}
            isSearchable={false}
        />
    );
};

export default ColumnCardPriority;
