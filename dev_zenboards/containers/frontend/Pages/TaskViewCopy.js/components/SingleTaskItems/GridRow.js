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
    const filteredSprint = sprints && sprints.length > 0 && sprints?.filter(sprint => sprint.is_active && !sprint.is_completed);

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
                sprint_id: filteredSprint && filteredSprint.length === 1 ? filteredSprint[0].id : 0,
                sort_order: column.cards?.length + 1 ?? 1,
                due_date: ''
            }}
            onSubmit={onSubmitHandler}
        >
            {({ setFieldValue, handleSubmit }) => {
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

                            {filteredSprint && filteredSprint.length > 1 && (
                                <Select
                                    className='zenboards-select'
                                    classNamePrefix='zenboards-select'
                                    isSearchable={true}
                                    isClearable={true}
                                    options={filteredSprint.filter(sprint => !sprint.is_completed && sprint.is_active).map(sprint => ({ value: sprint.id, label: sprint.title }))}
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

                                {filteredSprint && filteredSprint.length > 1 && (
                                    <Select
                                        className="zenboards-select"
                                        classNamePrefix="zenboards-select"
                                        isSearchable
                                        isClearable
                                        menuPlacement="auto"
                                        options={filteredSprint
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
