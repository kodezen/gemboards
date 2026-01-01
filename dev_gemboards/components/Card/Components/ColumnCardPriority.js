import React from 'react';
import { __ } from '@wordpress/i18n';
import Select, { components } from 'react-select';
import { useFormikContext } from 'formik';
import { Flex, Icon, Text } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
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

const ColumnCardPriority = ({ priorityOptions, priorityValue }) => {
    const { boardId } = useParams();
    const { values, setFieldValue } = useFormikContext();

    const scrumTabGridView = localStorage.getItem(`gemboardsScrumTab-${boardId}`) === 'ActiveSprint';
    const kanbanTabGridView = localStorage.getItem(`gemboardsKanbanTab-${boardId}`) === 'Grid';
    const scrumTabBacklogView = localStorage.getItem(`gemboardsScrumTab-${boardId}`) === 'Backlog';
    const kanbanTabListView = localStorage.getItem(`gemboardsKanbanTab-${boardId}`) === 'List';

    const showGridView = kanbanTabGridView || scrumTabGridView;
    const showListView = kanbanTabListView || scrumTabBacklogView;

    const selectedValue =
        priorityOptions.find(
            opt =>
                opt.value === values?.priority?.slug ||
                opt.value === values?.priority ||
                opt.value === priorityValue
        ) || null;

    return (
        <Select
            name="priority"
            options={priorityOptions}
            value={selectedValue}
            isSearchable={false}
            components={{
                Placeholder,
                SingleValue,
                Option,
            }}
            classNamePrefix="gemboards-select"
            className={`gemboards-select gemboards-select--task-column-priority ${!showListView
                    ? 'gemboards-select--task-column-priority-grid'
                    : ''
                }`}
            onChange={(selected) => {
                const currentValue =
                    values?.priority?.slug || values?.priority;

                if (selected?.value === currentValue) {
                    setFieldValue('priority', '');
                } else {
                    setFieldValue('priority', selected?.value || '');
                }
            }}
        />
    );
};

export default ColumnCardPriority;
