import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, Text, Input, Icon, Table, Menu, Portal } from '@chakra-ui/react';
import { Avatar, AvatarGroup } from "@chakra-ui/react"
import { copyToClipboard, plugin_root_url, site_url, sliceString } from '@ZBUtils/helper';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
import { useDispatch, useSelector } from 'react-redux';
import { archiveCard, deleteCard, updateCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import SelectAndAddMembers from '@ZBComponents/SelectAndAddMembers';
import { addMemberToCard, removeMemberFromCard } from '@ZBRedux/slices/BoardSlice/cardMember/cardMember';
import CustomDateDropdown from '@ZBContainers/frontend/Pages/TaskViewCopy.js/ViewTaskDrawer/CustomDateSelector';
import { useNavigate, useParams } from 'react-router-dom';
import { useFormikContext } from 'formik';
import ResizeAbleTextArea from '@ZBComponents/ResizeAbleTextArea';
import ZenBoardsTooltip from '@ZBComponents/ZenBoardsTooltip';

//icons
import { MdOutlineEdit } from "react-icons/md";
import { HiOutlineDuplicate } from "react-icons/hi";
import { IoFlagSharp, IoShareOutline, IoShuffle } from "react-icons/io5";
import { LuArchive } from "react-icons/lu";
import { FaRegTrashCan } from "react-icons/fa6";
import { RiCloseLargeLine } from 'react-icons/ri';
import { FiCalendar } from 'react-icons/fi';

import "./styles.scss";

const ColumnCard = ({
    cardData,
    title,
    assignee = [],
    columnId,
    cardId,
    taskId,
    cardIndex,
    columnIndex,
    setOpenCardId,
    disableAssigneeEdit = false,
    listeners
}) => {
    const boards = useSelector((state) => state.boards);
    const { boardId: urlBoardId } = useParams();
    const { values, setFieldValue, handleSubmit } = useFormikContext();
    const formCard = values || {};
    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const [titleDraft, setTitleDraft] = useState(title);
    useEffect(() => setTitleDraft(formCard?.title ?? title ?? ''), [formCard?.title, title]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredMembers, setFilteredMembers] = useState([]);
    const [isOpenAddDate, setOpenAddDate] = useState(false);
    const [openAddMembers, setOpenAddMembers] = useState(false);
    const { boardId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const currentBoardMembers = boards?.data.find((item) => parseInt(item.id) === parseInt(boardId))?.board_assignee || [];

    const handleAssigneeMemberToCard = (member) => {
        const userId = member?.ID || member?.id;
        dispatch(addMemberToCard({ board_id: boardId, column_id: columnId, card_id: cardId, user_id: userId }));

        // Reflect in Formik immediately for dynamic UI
        const existing = Array.isArray(formCard?.assignee) ? formCard.assignee : [];
        const already = existing.some(a => (a?.ID || a?.id) === userId);
        const memberObj = {
            id: userId,
            name: member?.name,
            src: member?.src,
        };
        const next = already ? existing : [...existing, memberObj];

        setFieldValue('assignee', next);
        setFieldValue('task_id', taskId);
    };

    const handleRemoveMember = (member) => {
        const userId = member?.ID || member?.id;
        dispatch(removeMemberFromCard({ board_id: boardId, column_id: columnId, card_id: cardId, user_id: userId }));

        const existing = Array.isArray(formCard?.assignee) ? formCard.assignee : [];
        const next = existing.filter(a => (a?.ID || a?.id) !== userId);
        setFieldValue('assignee', next);
        setFieldValue('task_id', taskId);
    };

    useEffect(() => {
        if (searchQuery) {
            const filteredMembers = currentBoardMembers.filter((member) => member?.name?.toLowerCase().includes(searchQuery.toLowerCase()));
            setFilteredMembers(filteredMembers);
        } else setFilteredMembers(currentBoardMembers);
    }, [searchQuery]);

    const tabView = localStorage.getItem("zenboard-board-type-view");
    const isListTab = tabView === "List";

    const priorityOptions = [
        { value: 'high', label: <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><IoFlagSharp color="#C9372C" /> {__('High', 'zenboards')}</Text> },
        { value: 'medium', label: <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><IoFlagSharp color="#E2B203" /> {__('Medium', 'zenboards')}</Text> },
        { value: 'low', label: <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><IoFlagSharp color="#454F59" /> {__('Low', 'zenboards')}</Text> },
    ];

    function handleDone() {
        const trimmed = (titleDraft ?? '').trim();
        if (!trimmed) { setIsEditingTitle(false); return; }

        setFieldValue('title', trimmed);
        dispatch(updateCard({
            id: taskId,
            board_id: boardId,
            column_id: columnId,
            title: trimmed,
        }));

        setIsEditingTitle(false);
    }

    const columnTile = (
        isEditingTitle ? (
            <>
                {isListTab ? (
                    <Input
                        name="title"
                        placeholder={__('Enter task name', 'zenboards')}
                        value={titleDraft}
                        size="xs"
                        onChange={(e) => setTitleDraft(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') handleDone();
                            if (e.key === 'Escape') { setIsEditingTitle(false); setTitleDraft(formCard?.title ?? title ?? ''); }
                        }}
                        autoFocus
                        border="none"
                        maxHeight="26px"
                        style={{ caretColor: 'var(--zenboards-primary-color)', outlineColor: 'transparent' }}
                    />
                ) : (
                    <ResizeAbleTextArea
                        name="title"
                        placeholder={__('Enter task name', 'zenboards')}
                        value={titleDraft}
                        size="xs"
                        onChange={(e) => setTitleDraft(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') handleDone();
                            if (e.key === 'Escape') { setIsEditingTitle(false); setTitleDraft(formCard?.title ?? title ?? ''); }
                        }}
                        autoFocus
                        border="none"
                        maxHeight="200px"
                        style={{ caretColor: 'var(--zenboards-primary-color)', outlineColor: 'transparent' }}
                    />
                )}
            </>
        ) : (
            titleDraft && titleDraft.length > 45 ? (
                <ZenBoardsTooltip content={titleDraft} delay={100} suffix="board-title">
                    <Text fontSize={"sm"} fontWeight="normal" color="var(--zenboards-text-color)" userSelect="none">
                        {sliceString(titleDraft, 45, "...")}
                    </Text>
                </ZenBoardsTooltip>
            ) : (
                <Text fontSize={"sm"} fontWeight="normal" color="var(--zenboards-text-color)" userSelect="none">
                    {titleDraft}
                </Text>
            )
        )
    );

    const columnMenu = (
        <ZBMenu
            btnStyles={{
                color: "var(--zenboards-text-color)",
                bg: "transparent",
                height: "auto",
                padding: "4px",
            }}
            positioning={{ placement: "bottom-end" }}
            items={[
                {
                    label: __("Edit", "zenboards"), value: "edit", icon: <MdOutlineEdit />,
                    onClick: () => setIsEditingTitle(true)
                },
                { label: __("Duplicate", "zenboards"), value: "duplicate", icon: <HiOutlineDuplicate />, tag: __('Coming Soon', 'zenboards'), disabled: true, },
                {
                    label: __("Share", "zenboards"),
                    value: "share",
                    icon: <IoShareOutline />,

                    onClick: () => {
                        copyToClipboard(site_url + `/workspace/boards/${boardId}/?task_id=${taskId}&title=${(titleDraft || '').toLocaleLowerCase().replace(/\s+/g, '_')}`)
                    },
                },
                { label: __("Move", "zenboards"), value: "move", icon: <IoShuffle />, },
                { label: __("Archive", "zenboards"), value: "archive", icon: <LuArchive />, tag: __('Coming Soon', 'zenboards'), disabled: true, onClick: () => dispatch(archiveCard({ columnId, cardId, boardId })) },
                {
                    label: __("Delete", "zenboards"),
                    value: "delete",
                    icon: <FaRegTrashCan />,
                    styles: { color: 'fg.error', _hover: { bg: 'bg.error', color: 'fg.error' } },
                    onClick: () => dispatch(deleteCard({ columnId, cardId, boardId })),
                },
            ]}
        />
    );

    const dueDate = formCard?.due_date;
    const priorityValue = typeof formCard?.priority === 'string'
        ? formCard.priority
        : formCard?.priority?.name;

    const hasAssignees = values?.assignee && values?.assignee?.length > 0;

    return (
        <>
            {isListTab ? (
                <>
                    <Table.Root size="sm" interactive>
                        <Table.Body>
                            <Table.Row {...listeners}>
                                <Table.Cell htmlWidth="55%">
                                    <Flex
                                        alignItems="center"
                                        justifyContent={"space-between"}
                                        onClick={() => {
                                            if (isEditingTitle) return;
                                            setOpenCardId(null);
                                            navigate(`/boards/${boardId}/?task_id=${taskId}&title=${(titleDraft || '').toLocaleLowerCase().replace(/\s+/g, '_')}`);
                                        }}
                                    >
                                        {columnTile}
                                        {isEditingTitle ? (
                                            <Button
                                                size="xs"
                                                bg="var(--zenboards-primary-color)"
                                                color="#FFF"
                                                lineHeight="16px"
                                                fontSize="12px"
                                                fontWeight="500"
                                                height="auto"
                                                padding="4px 8px"
                                                ml="8px"
                                                onClick={handleDone}
                                            >
                                                {__('Update', 'zenboards')}
                                            </Button>
                                        ) : (
                                            columnMenu
                                        )}
                                    </Flex>
                                </Table.Cell>

                                <Table.Cell htmlWidth="15%">
                                    {hasAssignees ? (
                                        <AvatarGroup
                                            size="xs"
                                            stacking="last-on-top"
                                            onClick={() => setOpenAddMembers(true)}
                                            cursor="pointer"
                                        >
                                            {values.assignee.map((item) => (
                                                <Avatar.Root
                                                    key={item.name || item.id}
                                                    className="zenboards-avatar"
                                                    boxSize={6}
                                                    size="xs"
                                                    cursor="pointer"
                                                >
                                                    <Avatar.Fallback name={item.name || item.id} />
                                                    <Avatar.Image
                                                        src={item?.src ? item?.src : plugin_root_url + "/assets/images/avatar_placeholder.png"}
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
                                                            border={'1px solid var(--zenboards-border-color)'}
                                                            className='zenboards-avatar-btn'
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                handleRemoveMember(item);
                                                            }}
                                                        >
                                                            <Icon as={RiCloseLargeLine} color='#fff' boxSize="8px" />
                                                        </Button>
                                                    )}
                                                </Avatar.Root>
                                            ))}
                                        </AvatarGroup>
                                    ) : (
                                        <SelectAndAddMembers
                                            btnTitle=''
                                            btnBorder='1px solid transparent'
                                            assignees={values?.assignee}
                                            addAction={(member) => {
                                                dispatch(updateCard({
                                                    ...cardData,
                                                    assignee: [...(values?.assignee || []), member]
                                                }));
                                            }}
                                            removeAction={(member) => {
                                                dispatch(updateCard({
                                                    ...cardData,
                                                    assignee: (values?.assignee || []).filter(item => Number(item.id) !== Number(member.id))
                                                }));
                                            }}
                                        />
                                    )}

                                    {openAddMembers && (
                                        <SelectAndAddMembers
                                            btnTitle=''
                                            btnBorder='1px solid transparent'
                                            assignees={values?.assignee}
                                            addAction={(member) => {
                                                dispatch(updateCard({
                                                    ...cardData,
                                                    assignee: [...(values?.assignee || []), member]
                                                }));
                                            }}
                                            removeAction={(member) => {
                                                dispatch(updateCard({
                                                    ...cardData,
                                                    assignee: (values?.assignee || []).filter(item => Number(item.id) !== Number(member.id))
                                                }));
                                            }}
                                            isOpen={openAddMembers}
                                            onClose={() => setOpenAddMembers(false)}
                                        />
                                    )}
                                </Table.Cell>

                                <Table.Cell htmlWidth="15%">
                                    <Button
                                        fontSize="12px"
                                        bg={"transparent"}
                                        height="auto"
                                        width="fit-content"
                                        display="flex"
                                        justifyContent={dueDate ? 'center' : 'flex-start'}
                                        lineHeight="16px"
                                        padding="0px"
                                        onClick={() => { setOpenAddDate(prev => !prev); }}
                                        variant="plain"
                                    >
                                        {dueDate ? <><FiCalendar /> {dueDate}</> : <><FiCalendar /> {__("Set Dates", "zenboards")}</>}
                                    </Button>
                                </Table.Cell>

                                <Table.Cell htmlWidth="15%">
                                    <Menu.Root>
                                        <Menu.Trigger asChild>
                                            <Button
                                                variant="outline"
                                                size="xs"
                                                color="var(--zenboards-font-color)"
                                                borderRadius="4px"
                                                height="auto"
                                                minWidth="auto"
                                                padding={1}
                                                border="none"
                                                justifyContent="flex-start"
                                            >
                                                {priorityOptions.find(opt => opt.value === priorityValue)?.label || (
                                                    <>
                                                        <IoFlagSharp /> {__('Select Priority', 'zenboards')}
                                                    </>
                                                )}
                                            </Button>
                                        </Menu.Trigger>
                                        <Portal>
                                            <Menu.Positioner>
                                                <Menu.Content>
                                                    {priorityOptions.map((option) => (
                                                        <Menu.Item
                                                            key={option.value}
                                                            value={option.value}
                                                            onClick={() => {
                                                                setFieldValue('priority', option.value);
                                                                handleSubmit();
                                                            }}
                                                        >
                                                            {option.label}
                                                        </Menu.Item>
                                                    ))}
                                                </Menu.Content>
                                            </Menu.Positioner>
                                        </Portal>
                                    </Menu.Root>
                                </Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Root>
                </>
            ) : (
                <Flex
                    cursor="pointer"
                    bg="#ffffff"
                    borderRadius="4px"
                    border="1px solid #ffffff"
                    direction="column"
                    gap="6px"
                    padding="6px 12px"
                    boxShadow="var(--zenboards-box-shadow)"
                    {...listeners}
                >
                    <Flex
                        alignItems="flex-start"
                        justifyContent="space-between"
                        direction={isEditingTitle ? "column" : "row"}
                        onClick={() => {
                            if (isEditingTitle) return;
                            setOpenCardId(null);
                            navigate(`/boards/${boardId}/?task_id=${taskId}&title=${(titleDraft || '').toLocaleLowerCase().replace(/\s+/g, '_')}`);
                        }}
                    >
                        {columnTile}
                        {isEditingTitle ? (
                            <Button
                                size="xs"
                                bg="var(--zenboards-primary-color)"
                                color="#FFF"
                                lineHeight="16px"
                                fontSize="12px"
                                fontWeight="500"
                                height="auto"
                                padding="4px 8px"
                                m="8px 0"
                                onClick={handleDone}
                            >
                                {__('Update', 'zenboards')}
                            </Button>
                        ) : (
                            columnMenu
                        )}
                    </Flex>

                    <Flex alignItems="flex-end" flexWrap="wrap" gap={1}>
                        {hasAssignees && (
                            <AvatarGroup
                                size="xs"
                                stacking="last-on-top"
                                onClick={() => setOpenAddMembers(true)}
                                cursor="pointer"
                            >
                                {values.assignee.map((item) => (
                                    <Avatar.Root
                                        key={item.name || item.id}
                                        className="zenboards-avatar"
                                        boxSize={6}
                                        size="xs"
                                        cursor="pointer"
                                    >
                                        <Avatar.Fallback name={item.name || item.id} />
                                        <Avatar.Image
                                            src={item?.src ? item?.src : plugin_root_url + "/assets/images/avatar_placeholder.png"}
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
                                                border={'1px solid var(--zenboards-border-color)'}
                                                className='zenboards-avatar-btn'
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleRemoveMember(item);
                                                }}
                                            >
                                                <Icon as={RiCloseLargeLine} color='#fff' boxSize="8px" />
                                            </Button>
                                        )}
                                    </Avatar.Root>
                                ))}
                            </AvatarGroup>
                        )}

                        {!hasAssignees && (
                            <SelectAndAddMembers
                                btnTitle=''
                                btnBorder='1px solid transparent'
                                assignees={values?.assignee}
                                addAction={(member) => {
                                    dispatch(updateCard({
                                        ...cardData,
                                        assignee: [...(values?.assignee || []), member]
                                    }));
                                }}
                                removeAction={(member) => {
                                    dispatch(updateCard({
                                        ...cardData,
                                        assignee: (values?.assignee || []).filter(item => Number(item.id) !== Number(member.id))
                                    }));
                                }}
                            />
                        )}

                        {openAddMembers && (
                            <SelectAndAddMembers
                                btnTitle=''
                                btnBorder='1px solid transparent'
                                assignees={values?.assignee}
                                addAction={(member) => {
                                    dispatch(updateCard({
                                        ...cardData,
                                        assignee: [...(values?.assignee || []), member]
                                    }));
                                }}
                                removeAction={(member) => {
                                    dispatch(updateCard({
                                        ...cardData,
                                        assignee: (values?.assignee || []).filter(item => Number(item.id) !== Number(member.id))
                                    }));
                                }}
                                isOpen={openAddMembers}
                                onClose={() => setOpenAddMembers(false)}
                            />
                        )}

                        {/* Date selector */}
                        <Button
                            onClick={() => { setOpenAddDate(prev => !prev); }}
                            variant="outline"
                            size="xs"
                            color="var(--zenboards-font-color)"
                            borderRadius="4px"
                            height="auto"
                            minWidth="auto"
                            padding={1}
                            border="none"
                            justifyContent="flex-start"
                        >
                            {dueDate ? <><FiCalendar /> {dueDate}</> : <FiCalendar />}
                        </Button>

                        <Menu.Root>
                            <Menu.Trigger asChild>
                                <Button
                                    variant="outline"
                                    size="xs"
                                    color="var(--zenboards-font-color)"
                                    borderRadius="4px"
                                    height="auto"
                                    minWidth="auto"
                                    padding={1}
                                    border="none"
                                    justifyContent="flex-start"
                                >
                                    {priorityOptions.find(opt => opt.value === priorityValue)?.label || (
                                        <IoFlagSharp />
                                    )}
                                </Button>
                            </Menu.Trigger>
                            <Portal>
                                <Menu.Positioner>
                                    <Menu.Content>
                                        {priorityOptions.map((option) => (
                                            <Menu.Item
                                                key={option.value}
                                                value={option.value}
                                                onClick={() => {
                                                    setFieldValue('priority', option.value);
                                                    handleSubmit();
                                                }}
                                            >
                                                {option.label}
                                            </Menu.Item>
                                        ))}
                                    </Menu.Content>
                                </Menu.Positioner>
                            </Portal>
                        </Menu.Root>
                    </Flex >
                </Flex >
            )}

            {isOpenAddDate && (
                <CustomDateDropdown
                    setIsOpen={setOpenAddDate}
                    columnIndex={columnIndex}
                    cardIndex={cardIndex}
                    cardData={formCard}
                    top={isListTab ? "100%" : "45%"}
                    left={isListTab ? "60%" : "0"}
                    dropDownType={'listView'}
                />
            )}
        </>
    );
};

export default ColumnCard;
