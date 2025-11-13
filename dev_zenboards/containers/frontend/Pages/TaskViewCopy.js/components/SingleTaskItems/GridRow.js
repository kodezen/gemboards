import React, { useState, useMemo } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Menu, Portal, Text } from '@chakra-ui/react';
import { Formik } from 'formik';
import { generateSlug } from '@ZBUtils/helper';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { createCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import { IoCloseSharp, IoFlagSharp } from 'react-icons/io5';
import ResizeAbleTextArea from '@ZBComponents/ResizeAbleTextArea';
import CustomDateDropdown from '../../ViewTaskDrawer/CustomDateSelector';
import { FiCalendar } from 'react-icons/fi';
import { MdPersonAddAlt1 } from 'react-icons/md';
import SelectAndAddMembers from '@ZBComponents/SelectAndAddMembers';
import { addMemberToCard } from '@ZBRedux/slices/BoardSlice/cardMember/cardMember';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';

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
    const [openAddDate, setOpenAddDate] = useState(false);
    const [openAddMembers, setOpenAddMembers] = useState(false);
    const onSubmitHandler = async (values, actions) => {
        actions.setSubmitting(true)
        if (!values.title) {
            dispatch(showNotification({
                message: __("Title Missing!", "zencommunity"),
                isShow: true,
                type: "error",
            }))
            actions.setSubmitting(false)
            return;
        }
        const { assignees, ...rest } = values;
        dispatch(createCard(rest)).then(async ({ payload }) => {
            if (payload.res.id) {
                const responses = [];
                const addPromises = assignees.map(item =>
                    dispatch(
                        addMemberToCard({
                            board_id: payload.boardId,
                            column_id: payload.columnId,
                            card_id: payload.res.id,
                            user_id: item.id,
                        })
                    ))
                const results = await Promise.all(addPromises);
                responses = results.map(r => r.payload ?? r);
                actions.setSubmitting(false)
            }

            actions.setSubmitting(false)
            setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
            setOpenTaskInput(false);
        })
    }

    const initialValues = useMemo(() => ({
        column_id: column?.id,
        slug: "",
        title: "",
        board_id: boardId,
        id: `temp-${Date.now()}`,
        sprint_id: 1,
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



                            <SelectAndAddMembers
                                assignees={values?.assignees}
                                setIsOpen={setOpenAddMembers}
                                isOpen={openAddMembers}
                                suffix={openAddMembers ? 'task-modal' : 'task-modal-right'}
                                addAction={(member) => {
                                    setFieldValue('assignees', [...values.assignees, member]);
                                }}
                                removeAction={(member) => {
                                    setFieldValue('assignees', values.assignees.filter(item => Number(item.id) !== Number(member.id)));
                                }}
                            />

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
                    </Flex>
                )
            }}
        </Formik>
    );
};

export default GridRow;
