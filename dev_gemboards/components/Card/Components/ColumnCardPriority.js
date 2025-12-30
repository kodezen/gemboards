import React from 'react';
import { __ } from '@wordpress/i18n';
import Select from 'react-select';
import { LuFlag } from 'react-icons/lu';
import { useFormikContext } from 'formik';
import { Flex, Icon, Text } from '@chakra-ui/react';

const ColumnCardPriority = ({ priorityOptions, priorityValue, kanbanTabGridView }) => {
    const { values, setFieldValue } = useFormikContext();

    return (
        <Select
            name="priority"
            options={priorityOptions}
            placeholder={
                <>
                    {priorityOptions.find(opt => opt.value === priorityValue)?.label || (
                        <Flex alignItems="center" gap={1} border={!kanbanTabGridView ? "1px solid var(--gemboards-border-color)" : ""} padding={!kanbanTabGridView ? "4px" : "0"}>
                            <Icon as={LuFlag} boxSize="16px" />
                            {kanbanTabGridView &&
                                <Text fontWeight="500" color="var(--gemboards-font-color)">
                                    {__('Select Priority', 'gemboards')}
                                </Text>
                            }
                        </Flex>
                    )}
                </>
            }
            classNamePrefix="gemboards-select"
            className={`gemboards-select gemboards-select--task-column-priority ${!kanbanTabGridView ? "gemboards-select--task-column-priority-grid" : null}`}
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
