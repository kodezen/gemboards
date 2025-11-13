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
import SelectAndAddMembers from '@ZBComponents/SelectAndAddMembers';
import CustomDateDropdown from '../../ViewTaskDrawer/CustomDateSelector.js';
import { FiCalendar } from 'react-icons/fi';
import { IoCloseSharp } from 'react-icons/io5';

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
    const [openAddMembers, setOpenAddMembers] = useState(false);
    const [openAddDate, setOpenAddDate] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredMembers, setFilteredMembers] = useState([]);

    const currentBoardMembers = boards?.data.find((item) => parseInt(item.id) === parseInt(boardId))?.board_assignee || [];

    useEffect(() => {
        if (searchQuery) {
            const res = currentBoardMembers.filter((member) => member?.name?.toLowerCase().includes(searchQuery.toLowerCase()));
            setFilteredMembers(res);
        } else setFilteredMembers(currentBoardMembers);
    }, [searchQuery, currentBoardMembers]);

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
        dispatch(createCard(values)).finally(() => actions.setSubmitting(false))
    }

    const initialValues = useMemo(() => ({
        column_id: column?.id,
        slug: "",
        title: "",
        board_id: boardId,
        id: `temp-${Date.now()}`,
        sprint_id: isBacklogSprint ? column?.id : 0,
        sort_order: isBacklog ? backlogCards.length + 1 : column?.cards?.length + 1 ?? 1,
        assignees: Array.isArray(newTask?.assignees)
            ? newTask.assignees.map(a => ({ ...a, avatar: a?.avatar || a?.src }))
            : [],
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
                                    {/* Moght need this in future */}
                                    {/* Assignees picker */}
                                    {/* <AvatarGroup size="xs" stacking="last-on-top">
                                        {values?.assignees && values.assignees.length > 0 ? values.assignees.map((item) => (
                                            <Avatar.Root size="xs" key={item.name || item.id} position="relative" className="zenboards-avatar">
                                                <Avatar.Fallback name={item.name} />
                                                <Avatar.Image src={(item?.avatar || item?.src) ? (item?.avatar || item?.src) : plugin_root_url + "/assets/images/avatar_placeholder.png"} />
                                                <Button
                                                    position="absolute"
                                                    top="-3px"
                                                    left="-3px"
                                                    bg="white"
                                                    borderRadius="50%"
                                                    padding="2px"
                                                    width={'12px'}
                                                    minWidth={'12px'}
                                                    height={'12px'}
                                                    border={'1px solid var(--zenboards-border-color)'}
                                                    cursor={'pointer'}
                                                    className='zenboards-avatar-btn'
                                                    onClick={() => {
                                                        const userId = item?.ID || item?.id;
                                                        const nextLocal = (newTask?.assignees || []).filter(a => (a?.ID || a?.id) !== userId);
                                                        setNewTask(prev => ({ ...prev, assignees: nextLocal }));
                                                        const nextFormik = (values?.assignees || []).filter(a => (a?.ID || a?.id) !== userId);
                                                        setFieldValue('assignees', nextFormik);
                                                    }}
                                                >
                                                    <Icon as={RiCloseLargeLine} color='red' w={'8px'} height={'8px'} />
                                                </Button>
                                            </Avatar.Root>
                                        )) : "..."}
                                        <Avatar.Root size="xs" onClick={() => setOpenAddMembers(true)} cursor="pointer">
                                            <Avatar.Fallback>
                                                <Icon as={GoPlus} fontSize="20px" />
                                            </Avatar.Fallback>
                                        </Avatar.Root>
                                    </AvatarGroup>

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
                                    )} */}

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
                                            setFieldValue('assignees', newTask?.assignees);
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
                                {(values?.assignees || []).map((member) => (
                                    <Avatar
                                        key={member?.ID || member?.id}
                                        name={member?.name || 'User'}
                                        src={member?.src ? member.src : `${plugin_root_url}/assets/images/avatar_placeholder.png`}
                                    />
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
