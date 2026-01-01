import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Text, Icon, } from '@chakra-ui/react';
import Select, { components } from 'react-select';
import { useFormikContext } from 'formik';
import { IoFlagSharp } from 'react-icons/io5';

const Placeholder = (props) => (
    <components.Placeholder {...props}>
        <Flex align="center" gap="8px">
            <Icon as={IoFlagSharp} boxSize="14px" color="var(--gemboards-font-muted)" />
            <Text>{__('Select Priority', 'gemboards')}</Text>
        </Flex>
    </components.Placeholder>
);

const SingleValue = (props) => {
    const { data } = props;
    const IconComp = data.icon;

    return (
        <components.SingleValue {...props}>
            <Flex align="center" gap="8px">
                <Icon as={IconComp} boxSize="14px" color={data.color} />
                <Text>{data.label}</Text>
            </Flex>
        </components.SingleValue>
    );
};

const Option = (props) => {
    const { data } = props;
    const IconComp = data.icon;

    return (
        <components.Option {...props}>
            <Flex align="center" gap="8px">
                <Icon as={IconComp} boxSize="14px" color={data.color} />
                <Text>{data.label}</Text>
            </Flex>
        </components.Option>
    );
};

const Priority = ({ priorityOptions }) => {
    const { values, setFieldValue } = useFormikContext();
    
    return (
        <Select
            name="priority"
            options={priorityOptions}
            components={{
                Placeholder,
                SingleValue,
                Option,
            }}
            classNamePrefix="gemboards-select"
            className="gemboards-select gemboards-select--task-view-priority"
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

export default Priority;
