import React, { useState, useMemo } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Menu, Portal, Text } from '@chakra-ui/react';
import { Formik } from 'formik';
import { generateSlug } from '@ZBUtils/helper';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { createCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import Select from 'react-select';
import ZenPopup from '@ZBComponents/ZenPopup/ZenPopup';
import { IoCloseSharp, IoFlagSharp } from 'react-icons/io5';
import ResizeAbleTextArea from '@ZBComponents/ResizeAbleTextArea';
import CustomDateDropdown from '../../ViewTaskDrawer/CustomDateSelector';
import { FiCalendar } from 'react-icons/fi';
import { MdPersonAddAlt1 } from 'react-icons/md';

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

    const [openAddDate, setOpenAddDate] = useState(false);
    const [openAddMembers, setOpenAddMembers] = useState(false);
    const dispatch = useDispatch();
    const { boardId } = useParams();
    
    const onSubmitHandler = (values, actions) => {
        actions.setSubmitting(true)
        dispatch(createCard(values)).finally(() => actions.setSubmitting(false))
    }

    const isActiveSprint = localStorage.getItem("zenboard-board-type-view") === "active_sprint";
    const filteredSprint = sprints && sprints.length > 0 && sprints?.filter(sprint => sprint.is_active && !sprint.is_completed);

    const initialValues = useMemo(() => ({
        column_id: column?.id,
        slug: "",
        title: "",
        board_id: boardId,
        id: `temp-${Date.now()}`,
        sprint_id: filteredSprint && filteredSprint.length === 1 ? filteredSprint[0].id : 0,
        sort_order: column?.cards?.length + 1 ?? 1,
        assignees: Array.isArray(newTask?.assignees)
            ? newTask.assignees.map(a => ({ ...a, avatar: a?.avatar || a?.src }))
            : [],
        priority: newTask?.priority || '',
        due_date: newTask?.dueDate || ''
    }), [column?.id, boardId, column?.cards?.length]);

    return (
        <Formik
            enableReinitialize={true}
            initialValues={initialValues}
            onSubmit={onSubmitHandler}
        >
            {({ values, setFieldValue, handleSubmit }) => {
                return (
                    <Flex direction="column" alignItems="start" width="100%" bg="#fff">
                        <ResizeAbleTextArea
                            name="title"
                            placeholder={__('Enter task name', 'zenboards')}
                            value={values?.title}
                            size="xs"
                            onChange={e => {
                                const value = e.target.value;
                                setFieldValue('title', value);
                                setFieldValue('slug', generateSlug(value));
                            }}
                            border="none"
                            maxHeight="100px"
                            style={{ caretColor: 'var(--zenboards-primary-color)', outlineColor: 'transparent' }}
                        />

                        <Flex direction="column" width="calc(100% - 8px)" padding="0 0 8px 8px" mt={2}>
                            <Box position="relative">
                                <Button
                                    aria-label="Date"
                                    variant="outline"
                                    size="xs"
                                    color="var(--zenboards-font-color)"
                                    borderRadius="4px"
                                    height="auto"
                                    padding={1}
                                    border="none"
                                    width="100%"
                                    justifyContent="flex-start"
                                    onClick={() => setOpenAddDate((p) => !p)}
                                >
                                    {values?.due_date ? <><FiCalendar /> {values?.due_date}</> : <><FiCalendar /> {__('Add date', 'zenboards')}</>}
                                </Button>

                                {openAddDate && (
                                    <CustomDateDropdown
                                        setIsOpen={setOpenAddDate}
                                        dropDownType={'create-task'}
                                        top="30px"
                                        left="0px"
                                    />
                                )}
                            </Box>

                            <Menu.Root>
                                <Menu.Trigger asChild>
                                    <Button
                                        aria-label="Priority"
                                        variant="outline"
                                        size="xs"
                                        color="var(--zenboards-font-color)"
                                        borderRadius="4px"
                                        height="auto"
                                        padding={1}
                                        border="none"
                                        width="100%"
                                        justifyContent="flex-start"
                                    >
                                        {values?.priority ? <><IoFlagSharp /> <Text textTransform="capitalize">{values?.priority}</Text></> : <><IoFlagSharp /> {__('Add priority', 'zenboards')}</>}
                                    </Button>
                                </Menu.Trigger>

                                <Portal>
                                    <Menu.Positioner>
                                        <Menu.Content minW="180px" p="4px">
                                            <Menu.Item
                                                value="high"
                                                onClick={() => {
                                                    setNewTask(prev => ({ ...prev, priority: 'high' }));
                                                    setFieldValue('priority', 'high');
                                                    setFieldValue('column_id', column?.id);
                                                }}
                                                display="flex"
                                            >
                                                <IoFlagSharp color="#C9372C" />
                                                <Text as="span">{__('High', 'zenboards')}</Text>
                                            </Menu.Item>

                                            <Menu.Item
                                                value="medium"
                                                onClick={() => {
                                                    setNewTask(prev => ({ ...prev, priority: 'medium' }));
                                                    setFieldValue('priority', 'medium');
                                                    setFieldValue('column_id', column?.id);
                                                }}
                                                display="flex"
                                            >
                                                <IoFlagSharp color="#E2B203" />
                                                <Text as="span">{__('Medium', 'zenboards')}</Text>
                                            </Menu.Item>

                                            <Menu.Item
                                                value="low"
                                                onClick={() => {
                                                    setNewTask(prev => ({ ...prev, priority: 'low' }));
                                                    setFieldValue('priority', 'low');
                                                    setFieldValue('column_id', column?.id);
                                                }}
                                                display="flex"
                                            >
                                                <IoFlagSharp color="#454F59" />
                                                <Text as="span">{__('Low', 'zenboards')}</Text>
                                            </Menu.Item>
                                        </Menu.Content>
                                    </Menu.Positioner>
                                </Portal>
                            </Menu.Root>

                            {/* <Button
                                aria-label="Member"
                                variant="outline"
                                size="xs"
                                color="var(--zenboards-font-color)"
                                borderRadius="4px"
                                height="auto"
                                padding={1}
                                border="none"
                                width="100%"
                                justifyContent="flex-start"
                                onClick={() => setOpenAddMembers(true)}
                            >
                                <MdPersonAddAlt1 /> {__('Add member', 'zenboards')}
                            </Button> */}

                            {openAddMembers && (
                                <SelectAndAddMembers
                                    members={filteredMembers}
                                    setSearchQuery={setSearchQuery}
                                    assignees={values?.assignees}
                                    setIsOpen={setOpenAddMembers}
                                    suffix={openAddMembers ? 'task-modal' : 'task-modal-right'}
                                    addAction={(member) => {
                                        const userId = member?.ID || member?.id;
                                        const existing = Array.isArray(newTask?.assignees) ? newTask.assignees : [];
                                        const already = existing.some(a => (a?.ID || a?.id) === userId);
                                        const memberObj = { id: userId, name: member?.name, avatar: member?.avatar };
                                        const nextLocal = already ? existing : [...existing, memberObj];
                                        setNewTask(prev => ({ ...prev, assignees: nextLocal }));

                                        const existingFormik = Array.isArray(values?.assignees) ? values.assignees : [];
                                        const alreadyFormik = existingFormik.some(a => (a?.ID || a?.id) === userId);
                                        const nextFormik = alreadyFormik ? existingFormik : [...existingFormik, memberObj];
                                        setFieldValue('assignees', nextFormik);
                                    }}
                                    removeAction={(member) => {
                                        const userId = member?.ID || member?.id;
                                        const existing = Array.isArray(newTask?.assignees) ? newTask.assignees : [];
                                        const nextLocal = existing.filter(a => (a?.ID || a?.id) !== userId);
                                        setNewTask(prev => ({ ...prev, assignees: nextLocal }));

                                        const existingFormik = Array.isArray(values?.assignees) ? values.assignees : [];
                                        const nextFormik = existingFormik.filter(a => (a?.ID || a?.id) !== userId);
                                        setFieldValue('assignees', nextFormik);
                                    }}
                                    top="125%"
                                    left="0%"
                                />
                            )}

                            <Flex alignItems="center" gap="8px" mt={2}>
                                <Button
                                    size="xs"
                                    bg="var(--zenboards-primary-color)"
                                    color="#FFF"
                                    lineHeight="16px"
                                    fontSize="12px"
                                    fontWeight="500"
                                    height="auto"
                                    padding="4px 8px"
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
                                    size="xs"
                                    bg="transparent"
                                    color="var(--zenboards-font-black)"
                                    lineHeight="16px"
                                    fontSize="12px"
                                    fontWeight="500"
                                    height="auto"
                                    padding="5px"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setOpenTaskInput(false);
                                        setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                                    }}
                                    border="1px solid var(--zenboards-border-color)"
                                    _hover={{ bg: "var(--zenboards-border-color)", border: "1px solid var(--zenboards-border-color)" }}
                                >
                                    <IoCloseSharp />
                                </Button>
                            </Flex>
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
        </Formik >
    );
};

export default GridRow;
