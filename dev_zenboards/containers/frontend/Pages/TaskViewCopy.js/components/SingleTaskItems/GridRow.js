import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Input, Text } from '@chakra-ui/react';
import { Field, Formik } from 'formik';
import { generateSlug } from '@ZBUtils/helper';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { createCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import Select from 'react-select';
import { useState } from 'react';
import ZenPopup from '@ZBComponents/ZenPopup/ZenPopup';

const GridRow = ({
    newTask,
    setNewTask,
    formatDate,
    setCurrentColumnId,
    column,
    setOpenTaskInput,
    sprints = null
}) => {
    const [isOpen, setIsOpen] = useState(false);

    const dispatch = useDispatch();
    const { boardId } = useParams();

    const isActiveSprint = localStorage.getItem("zenboard-board-type-view") === "active_sprint";

    const onSubmitHandler = (values, actions) => {
        actions.setSubmitting(true);

        if (isActiveSprint && values.sprint_id === 0) {
            setIsOpen(true);
            actions.setSubmitting(false);
            return;
        }

        dispatch(createCard(values))
        .finally(() => {
            actions.setSubmitting(false);
            setOpenTaskInput(false);
        })
    };

    return (
        <Formik
            initialValues={{
                column_id: column?.id,
                slug: "",
                title: "",
                board_id: boardId,
                id: `temp-${Date.now()}`,
                sprint_id: sprints && sprints.length === 1 ? sprints[0].id : 0,
                sort_order: column.cards?.length + 1 ?? 1,
                due_date: ''
            }}
            onSubmit={onSubmitHandler}
        >
            {({ values, setFieldValue, isSubmitting, handleSubmit }) => {
                return (
                    <Flex direction="column" alignItems="start" gap="8px" width="100%">

                        <Input
                            name="title"
                            placeholder={__('Enter task name', 'zenboards')}
                            size="xs"
                            bg={'white'}
                            onBlur={e => {
                                const value = e.target.value;
                                setFieldValue('title', value);
                                setFieldValue('slug', generateSlug(value));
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
                                    setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                                    setOpenTaskInput(false);
                                }}
                            >
                                {__('Close', 'zenboards')}
                            </Button>

                            {sprints && sprints.length > 1 && (
                                <Select
                                    className='zenboards-select'
                                    classNamePrefix='zenboards-select'
                                    isSearchable={true}
                                    isClearable={true}
                                    options={sprints.filter(sprint => !sprint.is_completed).map(sprint => ({ value: sprint.id, label: sprint.title }))}
                                    onChange={(option) => {
                                        setFieldValue('sprint_id', option.value);
                                    }}
                                />
                            )}
                        </Flex>

                        <ZenPopup
                            isOpen={isOpen}
                            onClose={() => {
                                setFieldValue('assignees', newTask.assignees);
                                setFieldValue('priority', newTask.priority || null);
                                setFieldValue('due_date', newTask.dueDate || null);
                                setFieldValue('column_id', column?.id);
                                handleSubmit();
                                setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                                setIsOpen(false);
                            }}
                            placement="bottom-left"
                            maxWidth="256px"
                        >
                            <Flex direction="column" gap="10px" marginTop="16px" >
                                <Text fontSize="0.875rem" color="#FDB022" m={0}>
                                    {__(
                                        'Without selecting sprint, the task will be added to the backlog.',
                                        'zenboards'
                                    )}
                                </Text>

                                {sprints && sprints.length > 1 && (
                                    <Select
                                        className="zenboards-select"
                                        classNamePrefix="zenboards-select"
                                        isSearchable
                                        isClearable
                                        menuPlacement="auto"
                                        options={sprints
                                            .filter((s) => !s.is_completed)
                                            .map((s) => ({
                                                value: s.id,
                                                label: s.title,
                                            }))}
                                        onChange={(option) => {
                                            setFieldValue('sprint_id', option.value);
                                        }}
                                    />
                                )}

                                <Flex justify="flex-end" gap="8px">
                                    <Button
                                        size="xs"
                                        variant="outline"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {__('Cancel', 'zenboards')}
                                    </Button>

                                    <Button
                                        size="xs"
                                        bg="var(--zenboards-primary-color)"
                                        color="white"
                                        onClick={async () => {
                                            setIsOpen(false);
                                            setFieldValue('assignees', newTask.assignees);
                                            setFieldValue('priority', newTask.priority || null);
                                            setFieldValue('due_date', newTask.dueDate || null);
                                            setFieldValue('column_id', column?.id);
                                            handleSubmit();
                                            setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                                        }}
                                    >
                                        {__('Continue', 'zenboards')}
                                    </Button>
                                </Flex>
                            </Flex>
                        </ZenPopup>
                    </Flex>
                )
            }}
        </Formik>
    );
};

export default GridRow;
