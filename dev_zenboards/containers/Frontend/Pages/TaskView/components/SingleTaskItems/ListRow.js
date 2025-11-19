import React, { useEffect, useMemo, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Avatar, AvatarGroup, Box, Button, Flex, Input, Menu, Portal, Text } from '@chakra-ui/react';
import { CiFlag1 } from 'react-icons/ci';
import { Formik } from 'formik';
import { generateSlug, plugin_root_url } from '@ZBUtils/helper';
import { FiFlag } from 'react-icons/fi';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import CustomDateDropdown from '../../ViewTaskDrawer/CustomDateSelector.js';
import { FiCalendar } from 'react-icons/fi';
import { IoCloseSharp } from 'react-icons/io5';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice.js';
import { addMemberToCard } from '@ZBRedux/slices/BoardSlice/cardMember/cardMember.js';
import SelectAndAddMembers from '@ZBComponents/SelectAndAddMembers/index.js';

const ListRow = ({
    newTask,
    setNewTask,
    formatDate,
    setCurrentColumnId,
    column = {},
    setOpenTaskInput,
    isBacklog = false,
    isBacklogSprint = false,
    backlogCards = [],
}) => {
    const { boardId } = useParams();
    const dispatch = useDispatch();
    const boards = useSelector((state) => state.boards);
    const [openAddDate, setOpenAddDate] = useState(false);

    const currentBoardMembers = boards?.data.find((item) => parseInt(item.id) === parseInt(boardId))?.board_assignee || [];

    const addAssigneeLocal = (member) => {
        const userId = member?.ID || member?.id;
        setNewTask(prev => {
            const existing = Array.isArray(prev?.assignees) ? prev.assignees : [];
            const already = existing.some(a => (a?.ID || a?.id) === userId);
            const memberObj = { id: userId, name: member?.name, avatar: member?.avatar || member?.src };
            const next = already ? existing : [...existing, memberObj];
            return { ...prev, assignees: next };
        });
    };

    const removeAssigneeLocal = (member) => {
        const userId = member?.ID || member?.id;
        setNewTask(prev => {
            const existing = Array.isArray(prev?.assignees) ? prev.assignees : [];
            const next = existing.filter(a => (a?.ID || a?.id) !== userId);
            return { ...prev, assignees: next };
        });
    };
    const onSubmitHandler = (values, actions) => {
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

                const addPromises = assignees.map(item =>
                    dispatch(
                        addMemberToCard({
                            board_id: payload.boardId,
                            column_id: payload.columnId,
                            card_id: payload.res.id,
                            user_id: item.id,
                        })
                    ))
                await Promise.all(addPromises);
                actions.setSubmitting(false)
                setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                setOpenTaskInput(false);
            } else {
                actions.setSubmitting(false)
                setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                setOpenTaskInput(false);
            }

        })
    }

    const initialValues = useMemo(() => ({
        column_id: column?.id,
        slug: "",
        title: "",
        board_id: boardId,
        id: `temp-${Date.now()}`,
        sprint_id: isBacklogSprint ? column?.id : 0,
        sort_order: isBacklog ? backlogCards.length + 1 : column?.cards?.length + 1 ?? 1,
        assignees: [],
        priority: newTask?.priority || '',
        due_date: newTask?.dueDate || ''
    }), [column?.id, boardId, column?.cards?.length]);

    return (
        <Formik
            enableReinitialize={false}
            initialValues={initialValues}
            onSubmit={onSubmitHandler}
        >
            {({ values, setFieldValue, isSubmitting, handleSubmit, ...rest }) => {
                return (
                    <Flex
                        role="row"
                        align="center"
                        gap="8px"
                        p="8px 12px 8px 0"
                        borderBottom="1px solid var(--zenboards-border-color)"
                    >
                        {/* Name (55%) */}
                        <Box flexBasis="55%" flexShrink={0}>
                            <Flex align="center" justifyContent="space-between" gap="8px">
                                <Input
                                    name="title"
                                    placeholder={__('Enter task name', 'zenboards')}
                                    value={values.title}
                                    size="xs"
                                    onChange={e => {
                                        const value = e.target.value;
                                        setFieldValue('title', value);
                                        setFieldValue('slug', generateSlug(value));
                                    }}
                                    border="none"
                                    maxHeight="26px"
                                    style={{ caretColor: 'var(--zenboards-primary-color)', outlineColor: 'transparent' }}
                                />

                                <Flex align="center" gap="6px" position={"relative"}>
                                    <SelectAndAddMembers
                                        assignees={values?.assignees}
                                        btnTitle=''
                                        addAction={(member) => {
                                            setFieldValue('assignees', [...values.assignees, member]);
                                        }}
                                        removeAction={(member) => {
                                            setFieldValue('assignees', values.assignees.filter(item => Number(item.id) !== Number(member.id)));
                                        }}
                                    />

                                    {/* Date picker */}
                                    <Box position="relative">
                                        <Button
                                            aria-label="Date"
                                            size="xs"
                                            color="var(--zenboards-text-color)"
                                            borderRadius="4px"
                                            height="auto"
                                            padding={1}
                                            border="1px solid var(--zenboards-border-color)"
                                            bg="transparent"
                                            onClick={() => setOpenAddDate((p) => !p)}
                                        >
                                            <FiCalendar />
                                        </Button>

                                        {openAddDate && (
                                            <CustomDateDropdown
                                                setIsOpen={setOpenAddDate}
                                                dropDownType={'create-task'}
                                                top="43px"
                                                left="-85px"
                                            />
                                        )}
                                    </Box>

                                    {/* Priority select */}
                                    <Menu.Root>
                                        <Menu.Trigger asChild>
                                            <Button
                                                aria-label="Priority"
                                                size="xs"
                                                color="var(--zenboards-text-color)"
                                                borderRadius="4px"
                                                height="auto"
                                                padding={1}
                                                border="1px solid var(--zenboards-border-color)"
                                                bg="transparent"
                                            >
                                                <FiFlag />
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
                                                    >
                                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                                                            <CiFlag1 />
                                                            <Text as="span" color="#C9372C">{__('High', 'zenboards')}</Text>
                                                        </span>
                                                    </Menu.Item>

                                                    <Menu.Item
                                                        value="medium"
                                                        onClick={() => {
                                                            setNewTask(prev => ({ ...prev, priority: 'medium' }));
                                                            setFieldValue('priority', 'medium');
                                                            setFieldValue('column_id', column?.id);
                                                        }}
                                                    >
                                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                                                            <CiFlag1 />
                                                            <Text as="span" color="#E2B203">{__('Medium', 'zenboards')}</Text>
                                                        </span>
                                                    </Menu.Item>

                                                    <Menu.Item
                                                        value="low"
                                                        onClick={() => {
                                                            setNewTask(prev => ({ ...prev, priority: 'low' }));
                                                            setFieldValue('priority', 'low');
                                                            setFieldValue('column_id', column?.id);
                                                        }}
                                                    >
                                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                                                            <CiFlag1 />
                                                            <Text as="span" color="#454F59">{__('Low', 'zenboards')}</Text>
                                                        </span>
                                                    </Menu.Item>
                                                </Menu.Content>
                                            </Menu.Positioner>
                                        </Portal>
                                    </Menu.Root>

                                    {/* Actions */}
                                    <Button
                                        size="xs"
                                        bg="var(--zenboards-primary-color)"
                                        color="#FFF"
                                        lineHeight="16px"
                                        fontSize="12px"
                                        fontWeight="500"
                                        height="auto"
                                        padding="4px 8px"
                                        isDisabled={isSubmitting}
                                        loading={isSubmitting}
                                        onClick={() => {
                                            setFieldValue('priority', newTask?.priority || null);
                                            setFieldValue('due_date', newTask?.dueDate || null);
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
                        </Box>

                        {/* Assignees (15%) */}
                        <Box flexBasis="15%" flexShrink={0} position="relative">
                            <AvatarGroup size="sm" max={4}>
                                {(values?.assignees || [])?.map((member) => (
                                    <Avatar.Root
                                        key={member.name || member.id}
                                        className="zenboards-avatar"
                                        boxSize={6}
                                        size="xs"
                                        cursor="pointer"
                                    >
                                        <Avatar.Fallback name={member.name || member.id} />
                                        <Avatar.Image src={member?.src ? member?.src : member.avatar ?? plugin_root_url + "/assets/images/avatar_placeholder.png"} boxSize="24px" onClick={() => setOpenAddMembers(true)} />
                                    </Avatar.Root>
                                ))}
                            </AvatarGroup>
                        </Box>

                        {/* Date (15%) */}
                        <Box flexBasis="15%" flexShrink={0} position="relative">
                            <Text fontSize="sm" color="gray.700">{formatDate(values?.due_date)}</Text>
                        </Box>

                        {/* Priority (15%) */}
                        <Box flexBasis="15%" flexShrink={0}>
                            <Flex align="center" gap="6px">
                                {values?.priority ? <CiFlag1 /> : null}
                                <Text fontSize="sm" color="gray.700">
                                    {values?.priority
                                        ? values?.priority.charAt(0).toUpperCase() + values?.priority.slice(1)
                                        : ''}
                                </Text>
                            </Flex>
                        </Box>
                    </Flex>
                )
            }}
        </Formik>
    )
};

export default ListRow;
