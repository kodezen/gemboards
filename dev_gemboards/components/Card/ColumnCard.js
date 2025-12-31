import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Text, Input } from '@chakra-ui/react';
import { copyToClipboard, site_url, sliceString } from '@GemBoardsUtils/helper';
import ZBMenu from '@GemBoardsComponents/Chakra/GemBoardMenu';
import { useDispatch, useSelector } from 'react-redux';
import { archiveCard, deleteCard, updateCard } from '@GemBoardsRedux/slices/BoardSlice/cards/cards';
import { removeMemberFromCard } from '@GemBoardsRedux/slices/BoardSlice/cardMember/cardMember';
import { useParams } from 'react-router-dom';
import { useFormikContext } from 'formik';
import ResizeAbleTextArea from '@GemBoardsComponents/ResizeAbleTextArea';
import GemBoardsTooltip from '@GemBoardsComponents/GemBoardsTooltip';
import KanbanColumnCard from './KanbanColumnCard';
import ScrumColumnCard from './ScrumColumnCard';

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
    columnId,
    cardId,
    taskId,
    cardIndex,
    columnIndex,
    setOpenCardId,
    disableAssigneeEdit = false,
    listeners,
    setColumns
}) => {
    const { data: kanbanBoard, scrumBoards } = useSelector((state) => state.boards);
    const boards = [...kanbanBoard, ...scrumBoards];
    const { values, setFieldValue, } = useFormikContext();
    const formCard = values || {};
    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const [titleDraft, setTitleDraft] = useState(title);
    useEffect(() => setTitleDraft(formCard?.title ?? title ?? ''), [formCard?.title, title]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredMembers, setFilteredMembers] = useState([]);
    const [isOpenAddDate, setOpenAddDate] = useState(false);
    const { boardId } = useParams();
    const dispatch = useDispatch();

    const currentBoardMembers = boards?.find((item) => parseInt(item.id) === parseInt(boardId))?.board_assignee || [];
    const [isRowHovered, setIsRowHovered] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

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

    const currentBoard = [...kanbanBoard, ...scrumBoards].find(
        (item) => Number(item?.id) === Number(boardId)
    );
    const isScrumBoard = currentBoard?.board_type === 'scrum';
    const isKanbanBoard = currentBoard?.board_type === 'kanban';

    const tabView = isScrumBoard
        ? (localStorage.getItem("gemboardsScrumTab") || "ActiveSprint")
        : (localStorage.getItem("gemboardsKanbanTab") || "List");
        
    const isListTab = tabView === "List" || tabView === "Backlog";

    const priorityOptions = [
        { value: 'high', label: <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="12px"><IoFlagSharp color="#C9372C" /> {__('High', 'gemboards')}</Text> },
        { value: 'medium', label: <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="12px"><IoFlagSharp color="#E2B203" /> {__('Medium', 'gemboards')}</Text> },
        { value: 'low', label: <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="12px"><IoFlagSharp color="#454F59" /> {__('Low', 'gemboards')}</Text> },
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
                        placeholder={__('Enter task name', 'gemboards')}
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
                        style={{ caretColor: 'var(--gemboards-primary-color)', outlineColor: 'transparent' }}
                        fontSize="14px"
                        fontWeight="500"
                        lineHeight="20px"
                        p={0}
                    />
                ) : (
                    <ResizeAbleTextArea
                        name="title"
                        placeholder={__('Enter task name', 'gemboards')}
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
                        style={{ caretColor: 'var(--gemboards-primary-color)', outlineColor: 'transparent' }}
                        fontSize="14px"
                        fontWeight="500"
                        lineHeight="20px"
                    />
                )}
            </>
        ) : (
            titleDraft && titleDraft.length > 30 ? (
                <GemBoardsTooltip content={titleDraft} delay={100} suffix="board-title">
                    <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--gemboards-font-black)" userSelect="none" whiteSpace="nowrap" cursor="pointer" _hover={{ color: "var(--gemboards-primary-color)" }}>
                        {sliceString(titleDraft, isListTab ? 45 : 25, "...")}
                    </Text>
                </GemBoardsTooltip>
            ) : (
                <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--gemboards-font-black)" userSelect="none" whiteSpace="nowrap" cursor="pointer" _hover={{ color: "var(--gemboards-primary-color)" }}>
                    {titleDraft}
                </Text>
            )
        )
    );

    const columnMenu = (
        <ZBMenu
            onOpenChange={(e) => setIsMenuOpen(e.open)}
            btnStyles={{
                color: "var(--gemboards-font-black)",
                bg: "transparent",
                height: "auto",
                minWidth: "auto",
            }}
            positioning={{ placement: "bottom-end" }}
            items={[
                {
                    label: __("Edit", "gemboards"), value: "edit", icon: MdOutlineEdit,
                    onClick: () => setIsEditingTitle(true)
                },
                { label: __("Duplicate", "gemboards"), value: "duplicate", icon: HiOutlineDuplicate, tag: __('Coming Soon', 'gemboards'), disabled: true, },
                {
                    label: __("Share", "gemboards"),
                    value: "share",
                    icon: IoShareOutline,

                    onClick: () => {
                        copyToClipboard(site_url + `/workspace/boards/${boardId}/?task_id=${taskId}&title=${(titleDraft || '').toLocaleLowerCase().replace(/\s+/g, '_')}`)
                    },
                },
                { label: __("Move", "gemboards"), value: "move", icon: IoShuffle, tag: __('Coming Soon', 'gemboards'), onClick: () => { } },
                { label: __("Archive", "gemboards"), value: "archive", icon: LuArchive, tag: __('Coming Soon', 'gemboards'), disabled: true, onClick: () => dispatch(archiveCard({ columnId, cardId, boardId, sprintId: cardData?.sprint_id })) },
                {
                    label: __("Delete", "gemboards"),
                    value: "delete",
                    icon: FaRegTrashCan,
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

    const updateProps = {
        cardData,
        title,
        columnId,
        cardId,
        taskId,
        cardIndex,
        columnIndex,
        setOpenCardId,
        disableAssigneeEdit,
        listeners,
        priorityOptions,
        columnTile,
        columnMenu,
        dueDate,
        priorityValue,
        hasAssignees,
        filteredMembers,
        isOpenAddDate,
        isRowHovered,
        isMenuOpen,
        setIsRowHovered,
        setIsMenuOpen,
        isEditingTitle,
        boardId,
        titleDraft,
        handleDone,
        setIsEditingTitle,
        isListTab,
        handleRemoveMember,
        formCard,
        setOpenAddDate,
        tabView,
        currentBoard,
        setColumns
    };

    const scrumTabGridView = isScrumBoard && localStorage.getItem(`gemboardsScrumTab-${boardId}`) === "ActiveSprint";
    const kanbanTabGridView = isScrumBoard && localStorage.getItem(`gemboardsKanbanTab-${boardId}`);
    // console.log({ isKanbanBoard, isScrumBoard, kanbanTabGridView });

    return (
        <>
            {isKanbanBoard && (
                <KanbanColumnCard
                    {...updateProps}
                />
            )}

            {isScrumBoard && (
                <ScrumColumnCard
                    {...updateProps}
                />
            )}
        </>
    );
};

export default ColumnCard;
