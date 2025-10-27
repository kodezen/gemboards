import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Input } from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import { generateSlug } from '@ZBUtils/helper';

const GridRow = ({
    newTask,
    setNewTask,
    formatDate,
    setCurrentColumnId,
    column,
    setOpenTaskInput,
}) => {
    const { values, setFieldValue, isSubmitting, handleSubmit } = useFormikContext();

    return (
        <Box display="flex" flexDirection="column" width="100%" gap="8px" alignItems="start">
            <Input
                width="100%"
                bg="#FFF"
                name="card_title"
                placeholder={__('Enter task name', 'zenboards')}
                value={newTask.title}
                onChange={(e) => {
                    const value = e.target.value;
                    setNewTask((prev) => ({ ...prev, title: value }));
                    setCurrentColumnId(column?.id);
                    setFieldValue('card_title', value);
                    setFieldValue('card_slug', generateSlug(value));
                    setFieldValue('column_id', column?.id);
                }}
            />
            <Box display="flex" alignItems="center" gap="8px">
                <Button
                    variant="solid"
                    size="xs"
                    bg="var(--zenboards-primary-color)"
                    color="#FFF"
                    isDisabled={isSubmitting || !newTask.title}
                    onClick={() => {
                        setFieldValue('assignees', newTask.assignees);
                        setFieldValue('priority', newTask.priority || null);
                        setFieldValue('due_date', newTask.dueDate || null);
                        setFieldValue('column_id', column?.id);
                        handleSubmit();
                        setOpenTaskInput(false);
                        setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                    }}
                >
                    {__('Save', 'zenboards')}
                </Button>
                <Button
                    variant="solid"
                    size="xs"
                    onClick={(e) => {
                        e.stopPropagation();
                        setOpenTaskInput(false);
                        setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                    }}
                >
                    {__('Close', 'zenboards')}
                </Button>
            </Box>
        </Box>
    );
};

export default GridRow;
