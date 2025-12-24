import React, { useState, useMemo } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import { Avatar, AvatarGroup, Box, Button, Flex, Icon, Menu, Portal, Text } from '@chakra-ui/react';
import { Formik } from 'formik';
import { generateSlug } from '@ZBUtils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { createCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import Select from 'react-select';
import ZenPopup from '@ZBComponents/GemBoardPopup/GemBoardPopup';
import { IoCloseSharp, IoFlagSharp } from 'react-icons/io5';
import ResizeAbleTextArea from '@ZBComponents/ResizeAbleTextArea';
import { FiUserPlus } from 'react-icons/fi';
import { MdPersonAddAlt1 } from 'react-icons/md';
import SelectAndAddMembers from '@ZBComponents/SelectAndAddMembers';
import { addMemberToCard, removeMemberFromCard } from '@ZBRedux/slices/BoardSlice/cardMember/cardMember';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';
import { RiCloseLargeLine } from 'react-icons/ri';
import CustomDateDropdown from '../../ViewTaskDrawer/CustomDateSelector';
import { LuFlag } from 'react-icons/lu';
import { RxCalendar } from 'react-icons/rx';

const GridRow = ({
    newTask,
    setNewTask,
    column,
    setOpenTaskInput,
    sprints = null,
    disableAssigneeEdit = false,
}) => {
    const { data: kanbanBoards, scrumBoards } = useSelector((state) => state.boards);
    const [isOpen, setIsOpen] = useState(false);
    const [openAddDate, setOpenAddDate] = useState(false);
    const dispatch = useDispatch();
    const { boardId } = useParams();
    const currentBoard = [...kanbanBoards, ...scrumBoards].find((item) => Number(item?.id) === Number(boardId));
    const isActiveSprint = localStorage.getItem("zb-board-scrum") === "ActiveSprint";
    const activeSprints = sprints && sprints.length > 0 && sprints?.filter(sprint => sprint.is_active && !sprint.is_completed);
    const isSprintActive = isActiveSprint && !activeSprints?.length && currentBoard?.board_type === 'scrum';

    const onSubmitHandler = async (values, actions) => {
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

        setOpenTaskInput(false);

        const { assignees, ...rest } = values;
        dispatch(createCard({
            ...rest,
            labels: rest?.labels?.length > 0 ? rest?.labels : "",
            due_date: rest?.due_date ? rest?.due_date : "",
        }))
            .then(async ({ payload }) => {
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
                    setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                    setOpenTaskInput(false);
                } else {
                    setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                    setOpenTaskInput(false);
                }
            })
            .finally(() => {
                actions.setSubmitting(false)
                if (values.sprint_id) {
                    dispatch(showNotification({
                        message: sprintf(
                            __("Task added to sprint %s", "gemboards"),
                            activeSprints[0].title
                        ),
                        isShow: true,
                        type: "success",
                    }))
                } else if (isSprintActive) {
                    dispatch(showNotification({
                        message: <Text as="span">{__("Task added to", "gemboards")} <strong>{__("Backlog", "gemboards")}</strong></Text>,
                        isShow: true,
                        type: "success",
                    }))
                }
            })
    }

    const initialValues = useMemo(() => ({
        column_id: isSprintActive ? 0 : column?.id,
        slug: "",
        title: "",
        board_id: boardId,
        id: `temp-${Date.now()}`,
        sprint_id: activeSprints && activeSprints?.length === 1 ? activeSprints[0].id : 0, // todo: we will improve it later like jira
        sort_order: column?.cards?.length + 1 ?? 1,
        assignees: [],
        priority: newTask?.priority || '',
        due_date: newTask?.dueDate || ''
    }), [column?.id, boardId, column?.cards?.length, isActiveSprint, activeSprints]);

    return (
        <Formik
            enableReinitialize={true}
            initialValues={initialValues}
            onSubmit={onSubmitHandler}
        >
            {({ values, setFieldValue, handleSubmit }) => {
                const priorityColors = {
                    high: "#C9372C",
                    medium: "#E2B203",
                    low: "#454F59"
                };
                return (
                    <Flex direction="column" alignItems="start" width="100%" bg="#fff" className='gemboards-add-card-in-grid'>
                        <ResizeAbleTextArea
                            name="title"
                            placeholder={__('Enter task name', 'gemboards')}
                            value={values?.title}
                            size="xs"
                            onChange={e => {
                                const value = e.target.value;
                                setFieldValue('title', value);
                                setFieldValue('slug', generateSlug(value));
                            }}
                            onKeyDown={(e) => (e.key === 'Enter') && handleSubmit() }
                            border="none"
                            maxHeight="100px"
                            style={{ caretColor: 'var(--gemboards-primary-color)', outlineColor: 'transparent' }}
                            fontSize="14px"
                            fontWeight="500"
                            lineHeight="20px"
                        />

                        <Flex direction="column" width="calc(100% - 8px)" padding="0 0 8px 8px" mt={2}>
                            <SelectAndAddMembers
                                btnTitle={
                                    <>
                                        {values?.assignees && values?.assignees?.length > 0 ? (
                                            <>
                                                <Text border="1px solid var(--gemboards-border-color)" borderRadius="4px" p={1}><MdPersonAddAlt1 /></Text>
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
                                            </>
                                        ) : (
                                            <Flex alignItems="center" gap={1} cursor="pointer">
                                                <Text fontSize="14px" border="1px solid var(--gemboards-border-color)" borderRadius="4px" p="2px 4px">
                                                    <Icon as={FiUserPlus} boxSize="16px" />
                                                </Text>
                                                <Text fontSize="12px" fontWeight="500" lineHeight="16px" color="var(--gemboards-font-color)">{__('Assign members', 'gemboards')}</Text>
                                            </Flex>
                                        )}
                                    </>
                                }
                                btnIcon=""
                                btnStyles={{ padding: '4px', _hover: { bg: "var(--gemboards-secondary-color)" } }}
                                assignees={values?.assignees}
                                addAction={(member) => {
                                    setFieldValue('assignees', [...values.assignees, member]);
                                }}
                                removeAction={(member) => {
                                    setFieldValue('assignees', values.assignees.filter(item => Number(item.id) !== Number(member.id)));
                                }}
                                projectID={currentBoard.project_id}
                            />

                            <Box position="relative">
                                <Button
                                    aria-label="Date"
                                    variant="outline"
                                    size="xs"
                                    color="var(--gemboards-font-color)"
                                    borderRadius="4px"
                                    height="auto"
                                    padding={1}
                                    border="none"
                                    width="100%"
                                    justifyContent="flex-start"
                                    onClick={() => setOpenAddDate((p) => !p)}
                                >
                                    {values?.due_date ? (
                                        <>
                                            <Text border="1px solid var(--gemboards-border-color)" borderRadius="4px" p={1}><RxCalendar /></Text>
                                            {values?.due_date}
                                        </>
                                    ) : (
                                        <>
                                            <Text border="1px solid var(--gemboards-border-color)" borderRadius="4px" p={1}><RxCalendar /></Text>
                                            <Text color="var(--gemboards-font-color)">{__('Choose Due Date', 'gemboards')}</Text>
                                        </>
                                    )}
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
                                        color="var(--gemboards-font-color)"
                                        borderRadius="4px"
                                        height="auto"
                                        padding={1}
                                        border="none"
                                        width="100%"
                                        justifyContent="flex-start"
                                    >
                                        {values?.priority ? (
                                            <>
                                                <Text border="1px solid var(--gemboards-border-color)" borderRadius="4px" p={1}>
                                                    <IoFlagSharp color={priorityColors[values?.priority]} />
                                                </Text>
                                                <Text textTransform="capitalize">{values?.priority}</Text>
                                            </>
                                        ) : (
                                            <>
                                                <Text border="1px solid var(--gemboards-border-color)" borderRadius="4px" p={1}><LuFlag /> </Text>
                                                <Text color="var(--gemboards-font-color)">{__('Set priority', 'gemboards')}</Text>
                                            </>
                                        )}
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
                                                    if (isSprintActive) setFieldValue('column_id', 0);
                                                    else setFieldValue('column_id', column?.id);
                                                }}
                                                display="flex"
                                            >
                                                <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><IoFlagSharp color="#C9372C" /> {__('High', 'gemboards')}</Text>
                                            </Menu.Item>

                                            <Menu.Item
                                                value="medium"
                                                onClick={() => {
                                                    setNewTask(prev => ({ ...prev, priority: 'medium' }));
                                                    setFieldValue('priority', 'medium');
                                                    if (isSprintActive) setFieldValue('column_id', 0);
                                                    else setFieldValue('column_id', column?.id);
                                                }}
                                                display="flex"
                                            >
                                                <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><IoFlagSharp color="#E2B203" /> {__('Medium', 'gemboards')}</Text>
                                            </Menu.Item>

                                            <Menu.Item
                                                value="low"
                                                onClick={() => {
                                                    setNewTask(prev => ({ ...prev, priority: 'low' }));
                                                    setFieldValue('priority', 'low');
                                                    if (isSprintActive) setFieldValue('column_id', 0);
                                                    else setFieldValue('column_id', column?.id);
                                                }}
                                                display="flex"
                                            >
                                                <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><IoFlagSharp color="#454F59" /> {__('Low', 'gemboards')}</Text>
                                            </Menu.Item>
                                        </Menu.Content>
                                    </Menu.Positioner>
                                </Portal>
                            </Menu.Root>

                            <Flex alignItems="center" gap="8px" mt={2}>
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
                                    isDisabled={!newTask.title}
                                    onClick={() => {
                                        setFieldValue('priority', newTask.priority || null);
                                        if (isSprintActive) setFieldValue('column_id', 0);
                                        else setFieldValue('column_id', column?.id);
                                        handleSubmit();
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
                                    border="1px solid var(--gemboards-border-color)"
                                    _hover={{ bg: "var(--gemboards-border-color)", border: "1px solid var(--gemboards-border-color)" }}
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
                                if (isSprintActive) setFieldValue('column_id', 0);
                                else setFieldValue('column_id', column?.id);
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
                                        'gemboards'
                                    )}
                                </Text>

                                {activeSprints && activeSprints.length > 1 && (
                                    <Select
                                        className="gemboards-select"
                                        classNamePrefix="gemboards-select"
                                        isSearchable
                                        isClearable
                                        menuPlacement="auto"
                                        options={activeSprints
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
                                        {__('Cancel', 'gemboards')}
                                    </Button>

                                    <Button
                                        size="xs"
                                        bg="var(--gemboards-primary-color)"
                                        color="white"
                                        onClick={async () => {
                                            setIsOpen(false);
                                            setFieldValue('assignees', newTask.assignees);
                                            setFieldValue('priority', newTask.priority || null);
                                            setFieldValue('due_date', newTask.dueDate || null);
                                            if (isSprintActive) setFieldValue('column_id', 0);
                                            else setFieldValue('column_id', column?.id);
                                            handleSubmit();
                                            setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                                        }}
                                    >
                                        {__('Continue', 'gemboards')}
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
