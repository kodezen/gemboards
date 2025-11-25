import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Text, Input, Table, Box } from '@chakra-ui/react';
import { copyToClipboard, site_url, sliceString } from '@ZBUtils/helper';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
import { useDispatch, useSelector } from 'react-redux';
import { archiveCard, deleteCard, updateCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import { addMemberToCard, removeMemberFromCard } from '@ZBRedux/slices/BoardSlice/cardMember/cardMember';
import { useNavigate, useParams } from 'react-router-dom';
import { useFormikContext } from 'formik';
import ResizeAbleTextArea from '@ZBComponents/ResizeAbleTextArea';
import ZenBoardsTooltip from '@ZBComponents/ZenBoardsTooltip';
import ColumnCardTitle from './Components/ColumnCardTitle';
import ColumnCardPriority from './Components/ColumnCardPriority';
import ColumnCardAddMember from './Components/ColumnCardAddMember';
import ColumnCardDate from './Components/ColumnCardDate';
import CustomDateDropdown from '@ZBContainers/Frontend/Pages/TaskView/ViewTaskDrawer/CustomDateSelector';

//icons
import { MdOutlineEdit } from "react-icons/md";
import { HiOutlineDuplicate } from "react-icons/hi";
import { IoFlagSharp, IoShareOutline, IoShuffle } from "react-icons/io5";
import { LuArchive } from "react-icons/lu";
import { FaRegTrashCan } from "react-icons/fa6";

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
    listeners,
}) => {
    const { data: kanabanBoard, scrumBoards } = useSelector((state) => state.boards);
    const boards = [...kanabanBoard, ...scrumBoards];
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

    const currentBoardMembers = boards?.find((item) => parseInt(item.id) === parseInt(boardId))?.board_assignee || [];
    const [isRowHovered, setIsRowHovered] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleAssigneeMemberToCard = (member) => {
        const userId = member?.ID || member?.id;
        dispatch(addMemberToCard({ board_id: boardId, column_id: columnId, card_id: cardId, user_id: userId, sprint_id: cardData?.sprint_id }));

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
        dispatch(removeMemberFromCard({ board_id: boardId, column_id: columnId, card_id: cardId, user_id: userId, sprint_id: cardData?.sprint_id }));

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

    // const tabView = localStorage.getItem("zenboard-board-type-view");
    // const tabView = localStorage.getItem("zenboard-board-type-view-kanban") || localStorage.getItem("zenboard-board-type-view-scrum");
    const currentBoard = [...kanabanBoard, ...scrumBoards].find(
        (item) => Number(item?.id) === Number(boardId)
    );
    const isScrumBoard = currentBoard?.board_type === 'scrum';
    const tabView = isScrumBoard
        ? (localStorage.getItem("zenboard-board-type-view-scrum") || "ActiveSprint")
        : (localStorage.getItem("zenboard-board-type-view-kanban") || "List");
    const isListTab = tabView === "List" || tabView === "Backlog";
    console.log({ tabView });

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
            id: cardId,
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
            titleDraft && titleDraft.length > 30 ? (
                <ZenBoardsTooltip content={titleDraft} delay={100} suffix="board-title">
                    <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--zenboards-font-black)" userSelect="none" whiteSpace="nowrap" cursor="pointer" _hover={{ color: "var(--zenboards-primary-color)" }}>
                        {sliceString(titleDraft, isListTab ? 45 : 25, "...")}
                    </Text>
                </ZenBoardsTooltip>
            ) : (
                <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--zenboards-font-black)" userSelect="none" whiteSpace="nowrap" cursor="pointer" _hover={{ color: "var(--zenboards-primary-color)" }}>
                    {titleDraft}
                </Text>
            )
        )
    );

    const columnMenu = (
        <ZBMenu
            onOpenChange={(e) => setIsMenuOpen(e.open)}
            btnStyles={{
                color: "var(--zenboards-font-black)",
                bg: "transparent",
                height: "auto",
                minWidth: "auto",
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
                { label: __("Move", "zenboards"), value: "move", icon: <IoShuffle />, onClick: () => { } },
                { label: __("Archive", "zenboards"), value: "archive", icon: <LuArchive />, tag: __('Coming Soon', 'zenboards'), disabled: true, onClick: () => dispatch(archiveCard({ columnId, cardId, boardId, sprintId: cardData?.sprint_id })) },
                {
                    label: __("Delete", "zenboards"),
                    value: "delete",
                    icon: <FaRegTrashCan />,
                    styles: { color: 'fg.error', _hover: { bg: 'bg.error', color: 'fg.error' } },
                    onClick: () => dispatch(deleteCard({ columnId, cardId, boardId, sprintId: cardData?.sprint_id })),
                },
            ]}
        />
    );

    const dueDate = formCard?.due_date;
    const priorityValue = typeof formCard?.priority === 'string'
        ? formCard.priority
        : formCard?.priority?.name;

    const hasAssignees = values?.assignees && values?.assignees?.length > 0;

    return (
        <>
            {isListTab ? (
                <>
                    <Table.Root size="sm" margin={0}>
                        <Table.Body>
                            <Table.Row
                                {...listeners}
                                onMouseEnter={() => setIsRowHovered(true)}
                                onMouseLeave={() => setIsRowHovered(false)}
                                style={{
                                    backgroundColor: isMenuOpen || isRowHovered ? 'var(--zenboards-secondary-color)' : undefined,
                                    transition: "background-color 0.2s ease-in-out"
                                }}
                            >
                                <Table.Cell htmlWidth="55%" cursor="pointer" padding="8px 12px">
                                    <ColumnCardTitle
                                        isEditingTitle={isEditingTitle}
                                        boardId={boardId}
                                        taskId={taskId}
                                        titleDraft={titleDraft}
                                        handleDone={handleDone}
                                        isMenuOpen={isMenuOpen}
                                        isRowHovered={isRowHovered}
                                        columnMenu={columnMenu}
                                        columnTile={columnTile}
                                        setIsEditingTitle={setIsEditingTitle}
                                        isListTab={isListTab}
                                        setOpenCardId={setOpenCardId}
                                        navigate={navigate}
                                    />
                                </Table.Cell>

                                <Table.Cell htmlWidth="15%" padding="4px 12px">
                                    <ColumnCardAddMember
                                        hasAssignees={hasAssignees}
                                        disableAssigneeEdit={disableAssigneeEdit}
                                        handleRemoveMember={handleRemoveMember}
                                        cardData={cardData}
                                        dispatch={dispatch}
                                        btnStyles={{ bg: "var(--zenboards-secondary-color)", color: "var(--zenboards-font-black)", minWidth: "auto", width: "auto", borderRadius: "full" }}
                                    />
                                </Table.Cell>

                                <Table.Cell htmlWidth="15%" padding="8px 12px">
                                    <ColumnCardDate
                                        dueDate={dueDate}
                                        setOpenAddDate={setOpenAddDate}
                                        isOpenAddDate={isOpenAddDate}
                                        columnIndex={columnIndex}
                                        cardIndex={cardIndex}
                                        formCard={formCard}
                                        isListTab={isListTab}
                                    />
                                </Table.Cell>

                                <Table.Cell htmlWidth="15%" padding="8px 12px">
                                    <ColumnCardPriority
                                        priorityOptions={priorityOptions}
                                        priorityValue={priorityValue}
                                        setFieldValue={setFieldValue}
                                        handleSubmit={handleSubmit}
                                        isListTab={isListTab}
                                    />
                                </Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Root>
                </>
            ) : (
                <Flex
                    cursor="pointer"
                    direction="column"
                    gap="6px"
                    bg="#ffffff"
                    border="1px solid var(--zenboards-border-color)"
                    borderRadius="4px"
                    boxShadow="var(--zenboards-box-shadow)"
                    onMouseEnter={() => setIsRowHovered(true)}
                    onMouseLeave={() => setIsRowHovered(false)}
                    {...listeners}
                >
                    <ColumnCardTitle
                        isEditingTitle={isEditingTitle}
                        boardId={boardId}
                        taskId={taskId}
                        titleDraft={titleDraft}
                        handleDone={handleDone}
                        isMenuOpen={isMenuOpen}
                        isRowHovered={isRowHovered}
                        columnMenu={columnMenu}
                        columnTile={columnTile}
                        setIsEditingTitle={setIsEditingTitle}
                        isListTab={isListTab}
                        setOpenCardId={setOpenCardId}
                        navigate={navigate}
                    />

                    <Box borderTop="1px solid var(--zenboards-border-color)">
                        <Flex alignItems="center" flexWrap="wrap" gap={2} padding="6px 12px">
                            <ColumnCardAddMember
                                isListTab={isListTab}
                                hasAssignees={hasAssignees}
                                disableAssigneeEdit={disableAssigneeEdit}
                                handleRemoveMember={handleRemoveMember}
                                cardData={cardData}
                                dispatch={dispatch}
                                btnStyles={{ mt: !hasAssignees ? "-16px" : "-12px", padding: !hasAssignees && !isListTab ? "4px" : "0px", border: !hasAssignees ? "1px solid var(--zenboards-border-color)" : "none" }}
                                height="20px"
                            />

                            <ColumnCardDate
                                dueDate={dueDate}
                                setOpenAddDate={setOpenAddDate}
                                isOpenAddDate={isOpenAddDate}
                                columnIndex={columnIndex}
                                cardIndex={cardIndex}
                                formCard={formCard}
                                isListTab={isListTab}
                                btnStyles={{ padding: "4px", border: "1px solid var(--zenboards-border-color)" }}
                            />

                            <ColumnCardPriority
                                priorityOptions={priorityOptions}
                                priorityValue={priorityValue}
                                setFieldValue={setFieldValue}
                                handleSubmit={handleSubmit}
                                isListTab={isListTab}
                                btnStyles={{ padding: "4px", border: "1px solid var(--zenboards-border-color)" }}
                            />
                        </Flex>
                    </Box >
                </Flex >
            )}
        </>
    );
};

export default ColumnCard;
