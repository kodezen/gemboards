import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Input } from '@chakra-ui/react';
import { Formik } from 'formik';
import { generateSlug } from '@ZBUtils/helper';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { createCard } from '@ZBRedux/slices/BoardSlice/cards/cards';

const GridRow = ({
    newTask,
    setNewTask,
    formatDate,
    setCurrentColumnId,
    column,
    setOpenTaskInput,
}) => {
    const { boardId } = useParams();
    const dispatch = useDispatch();
    const onSubmitHandler = (values, actions) => {
        actions.setSubmitting(true)
        dispatch(createCard(values)).finally(() => actions.setSubmitting(false))
    }
    return (
        <Formik
            enableReinitialize={true}
            initialValues={{
                column_id: column?.id,
                card_slug: "",
                card_title: "",
                board_id: boardId,
                id: `temp-${Date.now()}`,
                sprint_id: 1,
                sort_order: column.cards?.length + 1 ?? 1,
                due_date: ''
            }}
            onSubmit={onSubmitHandler}
        >
            {({ values, setFieldValue, isSubmitting, handleSubmit}) => {
                return (
                    <Flex direction="column" alignItems="start" gap="8px" width="100%">
                        <Input
                            name="card_title"
                            placeholder={__('Enter task name', 'zenboards')}
                            value={values.card_title}
                            size="xs"
                            bg={'white'}
                            onChange={e => {
                                const value = e.target.value;
                                setFieldValue('card_title', value);
                                setFieldValue('card_slug', generateSlug(value));
                            }}
                        />

                        <Flex alignItems="center" gap="8px">
                            <Button
                                variant="solid"
                                size="xs"
                                bg="var(--zenboards-primary-color)"
                                color="#FFF"
                                isDisabled={!newTask.title}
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
                        </Flex>
                    </Flex>
                )
            }}
        </Formik>
    );
};

export default GridRow;
