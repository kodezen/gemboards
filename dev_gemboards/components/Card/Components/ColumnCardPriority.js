import React from 'react';
import { __ } from '@wordpress/i18n';
import Select from 'react-select';
import { LuFlag } from 'react-icons/lu';
import { useFormikContext } from 'formik';
import { Flex, Icon, Text } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';

const ColumnCardPriority = ({ priorityOptions, priorityValue }) => {
    const { boardId } = useParams();
    const { values, setFieldValue } = useFormikContext();
    const scrumTabGridView = localStorage.getItem(`gemboardsScrumTab-${boardId}`) === "ActiveSprint";
    const kanbanTabGridView = localStorage.getItem(`gemboardsKanbanTab-${boardId}`) === "Grid";
    const scrumTabBacklogView = localStorage.getItem(`gemboardsScrumTab-${boardId}`) === "Backlog";
    const kanbanTabListView = localStorage.getItem(`gemboardsKanbanTab-${boardId}`) === "List";
    const notShowView = !kanbanTabGridView || !scrumTabGridView;
    const showGridView = kanbanTabGridView || scrumTabGridView;
    const showListView = kanbanTabListView || scrumTabBacklogView;
    console.log({notShowView, showView: showGridView});
    return (
        <Select
            name="priority"
            options={priorityOptions}
            placeholder={
                <>
                    {priorityOptions.find(opt => opt.value === priorityValue)?.label || (
                        <Flex alignItems="center" gap={1} border={!showListView ? "1px solid var(--gemboards-border-color)" : "1px solid transparent"} padding={showGridView ? "4px" : "0"}>
                            <Icon as={LuFlag} boxSize="16px" />
                            {showListView &&
                                <Text fontWeight="500" color="var(--gemboards-font-color)">
                                    {__('Select Priority', 'gemboards')}
                                </Text>
                            }
                        </Flex>
                    )}
                </>
            }
            classNamePrefix="gemboards-select"
            className={`gemboards-select gemboards-select--task-column-priority ${!showListView ? "gemboards-select--task-column-priority-grid" : null}`}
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
