import React, { useEffect, useMemo, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Avatar, AvatarGroup, Box, Button, Flex, Icon, Input, Menu, Portal, Text } from '@chakra-ui/react';
import { Formik } from 'formik';
import { generateSlug, plugin_root_url } from '@GemBoardsUtils/helper';
import { FiUserPlus } from 'react-icons/fi';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createCard } from '@GemBoardsRedux/slices/BoardSlice/cards/cards';
import CustomDateDropdown from '../../ViewTaskDrawer/CustomDateSelector.js';
import { IoCloseSharp, IoFlagSharp } from 'react-icons/io5';
import { showNotification } from '@GemBoardsRedux/slices/notificationSlice/notificationSlice.js';
import { addMemberToCard, removeMemberFromCard } from '@GemBoardsRedux/slices/BoardSlice/cardMember/cardMember.js';
import SelectAndAddMembers from '@GemBoardsComponents/SelectAndAddMembers/index.js';
import { RiCloseLargeLine } from 'react-icons/ri';
import { LuFlag } from 'react-icons/lu';
import { RxCalendar } from 'react-icons/rx';
import moment from "moment";

const ListRow = ({
    newTask,
    setNewTask,
    column = {},
    setOpenTaskInput,
    isBacklog = false,
    isBacklogSprint = false,
    backlogCards = [],
    disableAssigneeEdit = false,
}) => {
    const { boardId } = useParams();
    const dispatch = useDispatch();
    const boards = useSelector((state) => state.boards);
    const matchedBoard = boards.scrumBoards?.find((b) => Number(b.id) === Number(boardId));
    const [openAddDate, setOpenAddDate] = useState(false);
    const { data: kanbanBoards, scrumBoards } = useSelector((state) => state.boards);
    const currentBoard = [...kanbanBoards, ...scrumBoards].find((item) => Number(item?.id) === Number(boardId));
    const onSubmitHandler = (values, actions) => {
        actions.setSubmitting(true)
        if (!values.title) {
            dispatch(showNotification({
                message: __("Title Missing!", "gemboards"),
                isShow: true,
                type: "error",
            }))
            actions.setSubmitting(false)
            return;
        }

        const matchedBoard = boards.scrumBoards?.find((b) => Number(b.id) === Number(boardId));
        const defaultColumnId = matchedBoard?.columns?.length > 0 ? matchedBoard.columns[0].id : 0;

        const cardId = values.id || `temp-${Date.now()}`;

        const payload = {
            ...values,
            id: cardId,
            column_id: isBacklog ? 0 : (isBacklogSprint ? defaultColumnId : values.column_id || 0),
            sprint_id: isBacklogSprint ? column?.id || 0 : 0,
            labels: values?.labels?.length > 0 ? values.labels : "",
            due_date: values?.due_date ? values.due_date : "",
        };

        const { assignees, ...rest } = payload;

        dispatch(createCard(rest)).then(async ({ payload }) => {
            if (payload?.res?.id) {
                const addPromises = (assignees || []).map(item =>
                    dispatch(
                        addMemberToCard({
                            board_id: payload.boardId,
                            column_id: payload.columnId,
                            card_id: payload.res.id,
                            user_id: item.id,
                        })
                    ));
                await Promise.all(addPromises);
                actions.setSubmitting(false);
                setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                setOpenTaskInput(false);
            } else {
                actions.setSubmitting(false);
                setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                setOpenTaskInput(false);
            }
        })
    }

    const initialValues = useMemo(() => {
        const matchedBoard = boards.scrumBoards?.find((b) => Number(b.id) === Number(boardId));
        const defaultColumnId = matchedBoard?.columns?.length > 0 ? matchedBoard.columns[0].id : 0;
        const defaultColumnCardsLength = matchedBoard?.columns?.length > 0 ? (matchedBoard.columns[0].cards?.length || 0) : 0;

        const columnId = isBacklog ? 0 : (isBacklogSprint ? defaultColumnId : column?.id || defaultColumnId || 0);
        const sprintId = isBacklogSprint ? column?.id || 0 : 0;
        const sortOrder = isBacklog ? (backlogCards.length + 1) : (isBacklogSprint ? (defaultColumnCardsLength + 1) : (column?.cards?.length + 1 ?? 1));

        return {
            column_id: columnId,
            slug: "",
            title: "",
            board_id: boardId,
            id: `temp-${Date.now()}`,
            sprint_id: sprintId,
            sort_order: sortOrder,
            assignees: [],
            priority: newTask?.priority || '',
            due_date: newTask?.dueDate || ''
        };
    }, [column?.id, boardId, column?.cards?.length, backlogCards.length, boards.scrumBoards]);

    return (
        <Formik
            enableReinitialize={false}
            initialValues={initialValues}
            onSubmit={onSubmitHandler}
        >
            {({ values, setFieldValue, isSubmitting, handleSubmit, ...rest }) => {
                const priorityColors = {
                    high: "#C9372C",
                    medium: "#E2B203",
                    low: "#454F59"
                };
                return (
                    <Flex
                        role="row"
                        align="center"
                        gap="8px"
                        p="8px 12px 8px 0"
                        borderBottom="1px solid var(--gemboards-border-color)"
                        className='gemboards-add-card-in-list'
                        bg="#fff"
                    >
                        <Flex flexBasis="70%" align="center" justifyContent="space-between" gap="8px">
                            <Input
                                name="title"
                                placeholder={__('Enter task name', 'gemboards')}
                                value={values.title}
                                size="xs"
                                onChange={e => {
                                    const value = e.target.value;
                                    setFieldValue('title', value);
                                    setFieldValue('slug', generateSlug(value));
                                }}
                                border="none"
                                maxHeight="26px"
                                style={{ caretColor: 'var(--gemboards-primary-color)', outlineColor: 'transparent' }}
                                fontSize="14px"
                                fontWeight="500"
                                lineHeight="20px"
                            />

                            <Flex align="center" gap="6px" position={"relative"}>
                                <SelectAndAddMembers
                                    btnTitle={
                                        <>
                                            {values?.assignees && values?.assignees?.length > 0 ? (
                                                <AvatarGroup size="xs" stacking="last-on-top" boxSize="24px">
                                                    {values.assignees.slice(0, 2).map((item) => (
                                                        <Avatar.Root key={item.name || item.id} className="gemboards-avatar" boxSize="24px">
                                                            <Avatar.Fallback name={item.name || item.id} />
                                                            <Avatar.Image
                                                                src={
                                                                    item?.avatar
                                                                        ? item?.avatar
                                                                        : plugin_root_url + "/assets/images/avatar_placeholder.png"
                                                                }
                                                                boxSize="24px"
                                                            />
                                                            {!disableAssigneeEdit && (
                                                                <Button
                                                                    position="absolute"
                                                                    top="-4px"
                                                                    left="-4px"
                                                                    bg="red"
                                                                    color="#fff"
                                                                    borderRadius="50%"
                                                                    padding="2px"
                                                                    width="auto"
                                                                    minWidth="auto"
                                                                    height="auto"
                                                                    border={'1px solid var(--gemboards-border-color)'}
                                                                    className='gemboards-avatar-btn'
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        dispatch(
                                                                            removeMemberFromCard({
                                                                                board_id: values.board_id,
                                                                                column_id: values.column_id,
                                                                                card_id: values.id,
                                                                                user_id: item.id,
                                                                            })
                                                                        );
                                                                    }}
                                                                >
                                                                    <Icon as={RiCloseLargeLine} color="#fff" boxSize="8px" />
                                                                </Button>
                                                            )}
                                                        </Avatar.Root>
                                                    ))}
                                                    {values.assignees.length > 2 && (
                                                        <Avatar.Root boxSize="24px">
                                                            <Avatar.Fallback>+{values.assignees.length - 2}</Avatar.Fallback>
                                                        </Avatar.Root>
                                                    )}
                                                </AvatarGroup>
                                            ) : (
                                                <Text fontSize="14px" border="1px solid var(--gemboards-border-color)" borderRadius="4px" p="2px 4px" cursor="pointer">
                                                    <Icon as={FiUserPlus} boxSize="16px" />
                                                </Text>
                                            )}
                                        </>
                                    }
                                    btnStyles={{ _hover: { bg: "var(--gemboards-secondary-color)" } }}
                                    btnIcon=""
                                    assignees={values?.assignees}
                                    addAction={(member) => {
                                        setFieldValue('assignees', [...values.assignees, member]);
                                    }}
                                    removeAction={(member) => {
                                        setFieldValue('assignees', values.assignees.filter(item => Number(item.id) !== Number(member.id)));
                                    }}
                                    projectID={currentBoard?.project_id}
                                />

                                {/* Date picker */}
                                <Box position="relative">
                                    <Button
                                        variant="outline"
                                        size="xs"
                                        color="var(--gemboards-font-color)"
                                        borderRadius="4px"
                                        width="auto"
                                        height="auto"
                                        minWidth="auto"
                                        padding={1}
                                        justifyContent="flex-start"
                                        border="1px solid var(--gemboards-border-color)"
                                        onClick={() => setOpenAddDate((p) => !p)}
                                    >
                                        <RxCalendar />
                                        {values?.due_date ? moment(values?.due_date).format("MMM DD") : null}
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
                                            variant="outline"
                                            size="xs"
                                            color="var(--gemboards-font-color)"
                                            borderRadius="4px"
                                            width="auto"
                                            height="auto"
                                            minWidth="auto"
                                            padding={1}
                                            justifyContent="flex-start"
                                            border="1px solid var(--gemboards-border-color)"
                                        >
                                            <LuFlag color={priorityColors[values?.priority]} />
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
                                                    <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><IoFlagSharp color="#C9372C" /> {__('High', 'gemboards')}</Text>
                                                </Menu.Item>

                                                <Menu.Item
                                                    value="medium"
                                                    onClick={() => {
                                                        setNewTask(prev => ({ ...prev, priority: 'medium' }));
                                                        setFieldValue('priority', 'medium');
                                                        setFieldValue('column_id', column?.id);
                                                    }}
                                                >
                                                    <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><IoFlagSharp color="#E2B203" /> {__('Medium', 'gemboards')}</Text>
                                                </Menu.Item>

                                                <Menu.Item
                                                    value="low"
                                                    onClick={() => {
                                                        setNewTask(prev => ({ ...prev, priority: 'low' }));
                                                        setFieldValue('priority', 'low');
                                                        setFieldValue('column_id', column?.id);
                                                    }}
                                                >
                                                    <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><IoFlagSharp color="#454F59" /> {__('Low', 'gemboards')}</Text>
                                                </Menu.Item>
                                            </Menu.Content>
                                        </Menu.Positioner>
                                    </Portal>
                                </Menu.Root>

                                {/* Actions */}
                                <Button
                                    bg="var(--gemboards-primary-color)"
                                    color="#FFF"
                                    lineHeight="16px"
                                    fontSize="12px"
                                    fontWeight="500"
                                    variant="outline"
                                    size="xs"
                                    borderRadius="4px"
                                    width="auto"
                                    height="auto"
                                    minWidth="auto"
                                    padding="4px 8px"
                                    justifyContent="flex-start"
                                    isDisabled={isSubmitting}
                                    loading={isSubmitting}
                                    onClick={() => {
                                        setFieldValue('priority', newTask?.priority || null);
                                        setFieldValue('due_date', newTask?.dueDate || null);
                                        setFieldValue('column_id', isBacklog ? 0 : (isBacklogSprint ? (matchedBoard?.columns?.[0]?.id ?? 0) : column?.id || 0));
                                        handleSubmit();
                                        setOpenTaskInput(false);
                                        setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                                    }}
                                >
                                    {__('Save', 'gemboards')}
                                </Button>

                                <Button
                                    bg="transparent"
                                    color="var(--gemboards-font-black)"
                                    lineHeight="16px"
                                    fontSize="12px"
                                    fontWeight="500"
                                    variant="plain"
                                    size="xs"
                                    borderRadius="4px"
                                    width="auto"
                                    height="auto"
                                    minWidth="auto"
                                    padding="4px"
                                    justifyContent="flex-start"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setOpenTaskInput(false);
                                        setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                                    }}
                                    _hover={{ bg: "var(--gemboards-border-color)", border: "1px solid var(--gemboards-border-color)" }}
                                >
                                    <IoCloseSharp />
                                </Button>
                            </Flex>
                        </Flex>
                    </Flex>
                )
            }}
        </Formik>
    )
};

export default ListRow;
