import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { setTaskPriority } from '@GemBoardsRedux/slices/BoardSlice/TaskDetailsActions/TaskDetailsActions';
import { updateCard } from '@GemBoardsRedux/slices/BoardSlice/cards/cards';
import { Box, Button, Editable, Flex, IconButton, Table, Text } from '@chakra-ui/react';
import { primaryBtn } from '../../../../../../../assets/scss/chakra';
import ListRow from '../../components/SingleTaskItems/ListRow';
import ZBMenu from '@GemBoardsComponents/Chakra/GemBoardMenu';
import SortableCard from '@GemBoardsComponents/Card/SortableCard';
import { deleteSprint, updateSprint } from '@GemBoardsRedux/slices/BoardSlice/sprints/sprints';
import { handleDragEnd } from '../../helper';
import { closestCenter, DndContext } from '@dnd-kit/core';
// icons
import { RiArrowDownSLine, RiArrowUpSLine } from 'react-icons/ri';
import { LuArchive, LuCheck } from 'react-icons/lu';
import { GoPlus } from 'react-icons/go';
import { sliceString } from '@GemBoardsUtils/helper';
import GemBoardsTooltip from '@GemBoardsComponents/GemBoardsTooltip';

export default function BacklogSprint({
    index: columnIndex,
    column = {},
    columns = [],
    setColumns,
    setCurrentColumnId,
    openCardId,
    setOpenCardId,
    setOpenSprintModal,
    sensors,
    handleDragStart,
    setActiveId
}) {
    const dispatch = useDispatch();
    const { boardId } = useParams();
    const { data: kanbanBoards, scrumBoards } = useSelector((state) => state.boards);
    const currentBoard = [...kanbanBoards, ...scrumBoards].find(
        (item) => Number(item?.id) === Number(boardId)
    );

    const getColumnToggleKey = (id) => `gemboardsListColumnToggle-sprint-${id}`;
    const [toggleOn, setToggleOn] = useState(() => {
        const toggleState = localStorage.getItem(getColumnToggleKey(column.id));
        return toggleState === null ? true : toggleState === "true";
    });

    const [openTaskInput, setOpenTaskInput] = useState(false);
    const [newTask, setNewTask] = useState({
        title: "",
        assignees: [],
        priority: "",
        dueDate: null,
    });

    const handleDeleteColumn = (column_id) => {
        dispatch(deleteSprint({ id: column_id, board_id: currentBoard?.id }));
    };

    const handleCardReorder = (newCards) => {
        const updatedColumns = columns?.map((col) =>
            col.id === column.id ? { ...col, cards: newCards } : col
        );
        setColumns(updatedColumns);
    };

    const handleUpdateCardPriority = (card, priority) => {
        setColumns((prev) =>
            prev.map((col) =>
                col.id === column.id
                    ? {
                        ...col,
                        cards: (col.cards || []).map((c) =>
                            c.task_id === card.task_id ? { ...c, priority } : c
                        ),
                    }
                    : col
            )
        );

        dispatch(
            setTaskPriority({
                task_id: card.task_id,
                priority,
                board_id: currentBoard.board_id,
                column_id: column.id,
                sprint_id: card.sprint_id || 0,
            })
        );
    };

    const handleUpdateCardDate = (card, date) => {
        setColumns((prev) =>
            prev.map((col) =>
                col.id === column.id
                    ? {
                        ...col,
                        cards: (col.cards || []).map((c) =>
                            c.task_id === card.task_id ? { ...c, due_date: date } : c
                        ),
                    }
                    : col
            )
        );

        const updatedTask = {
            id: card.task_id,
            title: card.title,
            content: card.description,
            excerpt: "",
            card_data: {
                board_id: card.board_id ?? currentBoard.board_id,
                column_id: card.column_id ?? column.id,
                due_date: date,
                sort_order: card.sort_order || 0,
                sprint_id: card.sprint_id || 0,
                archived: card.archived || false,
            },
        };

        dispatch(updateCard(updatedTask));
    };

    const formatDate = (d) => {
        if (!d) return "";
        try {
            const date = typeof d === "string" ? new Date(d) : d;
            return date.toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
            });
        } catch {
            return String(d);
        }
    };

    function handleUpdateColumnTitle(nextValue) {
        const { cards, ...restCol } = column;
        dispatch(updateSprint({
            ...restCol,
            title: nextValue
        }));
    }

    return (
        <Flex direction="column" className="gemboards-tab-backlog__sprint">
            <Flex
                width="100%"
                alignItems="flex-start"
                gap="4px"
                key={`column_${column.id}`}
            >
                <Button
                    onClick={() =>
                        setToggleOn((prev) => {
                            const newValue = !prev;
                            localStorage.setItem(getColumnToggleKey(column.id), newValue);
                            return newValue;
                        })
                    }
                    variant="plain"
                    minWidth="auto"
                    height="auto"
                    padding={1}
                    _hover={{ bg: "var(--gemboards-secondary-color)" }}
                    bg="#fff"
                >
                    {toggleOn ? <RiArrowUpSLine /> : <RiArrowDownSLine />}
                </Button>

                <Flex
                    borderRadius="6px"
                    p={0}
                    direction="column"
                    gap={0}
                    width="100%"
                >
                    {/* Column header */}
                    <Box bg="#fff" borderRadius="4px">
                        <Box
                            display="flex"
                            justifyContent={"space-between"}
                            alignItems="center"
                            cursor="grab"
                            padding="4px"
                            borderRadius="4px"
                            height={column?.goal ? "72px" : "32px"}
                            bg="#22a06b0f"
                        >
                            {column?.goal ? (
                                <Flex direction="column" gap="8px" width="100%">
                                    <Flex justifyContent="space-between" alignItems="center" gap="8px">
                                        <Flex
                                            justifyContent="space-between"
                                            alignItems="center"
                                            gap="8px"
                                        >
                                            <Editable.Root defaultValue={column?.title || "Click to edit"}>
                                                <Editable.Preview
                                                    bg="#22A06B"
                                                    color="#fff"
                                                    fontWeight="500"
                                                    fontSize="12px"
                                                    lineHeight="16px"
                                                    padding="4px"
                                                    borderRadius="4px"
                                                    minHeight="24px"
                                                />
                                                <Editable.Input
                                                    padding="4px"
                                                    minHeight="24px"
                                                    fontWeight="500"
                                                    fontSize="12px"
                                                    lineHeight="16px"
                                                    onBlur={(e) => {
                                                        handleUpdateColumnTitle(e.target.value);
                                                    }}
                                                />
                                                <Editable.Control>
                                                    <Editable.SubmitTrigger asChild>
                                                        <IconButton variant="outline" size="xs" height='auto' padding={1} >
                                                            <LuCheck />
                                                        </IconButton>
                                                    </Editable.SubmitTrigger>
                                                </Editable.Control>
                                            </Editable.Root>

                                            <Box display="flex" gap="4px" alignItems="center">
                                                <ZBMenu
                                                    btnStyles={{ bg: "transparent" }}
                                                    items={[
                                                        {
                                                            label: __("Delete", "gemboards"),
                                                            value: "delete",
                                                            icon: LuArchive,
                                                            styles: {
                                                                color: "fg.error",
                                                                _hover: { bg: "bg.error", color: "fg.error" },
                                                            },
                                                            onClick: () => handleDeleteColumn(column?.id),
                                                        },
                                                    ]}
                                                />

                                                {!openTaskInput && (
                                                    <Button
                                                        variant="plain"
                                                        justifyContent="flex-start"
                                                        gap="4px"
                                                        minWidth="auto"
                                                        height="auto"
                                                        onClick={() => setOpenTaskInput(true)}
                                                        width="fit-content"
                                                        bg="#fff"
                                                    >
                                                        <GoPlus /> {__("Add Task", "gemboards")}
                                                    </Button>
                                                )}
                                            </Box>
                                        </Flex>

                                        <Button {...primaryBtn} size="sm" height="24px !important" padding="0 12px !important"
                                            onClick={(e) => {
                                                e.stopPropagation;
                                                setOpenSprintModal(true);
                                                setCurrentColumnId(column.id);
                                            }}
                                        >
                                            {column.is_active && __("Complete sprint", "gemboards")}
                                            {!column.is_active && !column.is_completed && __('Start sprint', 'gemboards')}
                                        </Button>
                                    </Flex>

                                    {column?.goal && column?.goal?.length > 110 ? (
                                        <GemBoardsTooltip content={column?.goal} delay={100} suffix="sprint-goal">
                                            <Text fontSize="16px" fontWeight="400" lineHeight="24px" color="var(--gemboards-font-color)" p="0 12px" cursor="pointer">{sliceString(column?.goal, 100, "...")}</Text>
                                        </GemBoardsTooltip>
                                    ) : (
                                        <Text fontSize="16px" fontWeight="400" lineHeight="24px" color="var(--gemboards-font-color)" p="0 12px">{column?.goal}</Text>
                                    )}
                                </Flex>
                            ) : (
                                <>
                                    <Flex
                                        justifyContent="space-between"
                                        alignItems="center"
                                        gap="8px"
                                    >
                                        <Editable.Root defaultValue={column?.title || "Click to edit"}>
                                            <Editable.Preview
                                                bg="#22A06B"
                                                color="#fff"
                                                fontWeight="500"
                                                fontSize="12px"
                                                lineHeight="16px"
                                                padding="4px"
                                                borderRadius="4px"
                                                minHeight="24px"
                                            />
                                            <Editable.Input
                                                padding="4px"
                                                minHeight="24px"
                                                fontWeight="500"
                                                fontSize="12px"
                                                lineHeight="16px"
                                                onBlur={(e) => {
                                                    handleUpdateColumnTitle(e.target.value);
                                                }}
                                            />
                                            <Editable.Control>
                                                <Editable.SubmitTrigger asChild>
                                                    <IconButton variant="outline" size="xs" height='auto' padding={1} >
                                                        <LuCheck />
                                                    </IconButton>
                                                </Editable.SubmitTrigger>
                                            </Editable.Control>
                                        </Editable.Root>

                                        <Box display="flex" gap="4px" alignItems="center">
                                            <ZBMenu
                                                btnStyles={{ bg: "transparent" }}
                                                items={[
                                                    {
                                                        label: __("Delete", "gemboards"),
                                                        value: "delete",
                                                        icon: LuArchive,
                                                        styles: {
                                                            color: "fg.error",
                                                            _hover: { bg: "bg.error", color: "fg.error" },
                                                        },
                                                        onClick: () => handleDeleteColumn(column?.id),
                                                    },
                                                ]}
                                            />

                                            {!openTaskInput && (
                                                <Button
                                                    variant="plain"
                                                    justifyContent="flex-start"
                                                    gap="4px"
                                                    minWidth="auto"
                                                    height="auto"
                                                    onClick={() => setOpenTaskInput(true)}
                                                    width="fit-content"
                                                >
                                                    <GoPlus /> {__("Add Task", "gemboards")}
                                                </Button>
                                            )}
                                        </Box>
                                    </Flex>

                                    <Button {...primaryBtn} size="sm" height="24px !important" padding="0 12px !important"
                                        onClick={(e) => {
                                            e.stopPropagation;
                                            setOpenSprintModal(true);
                                            setCurrentColumnId(column.id);
                                        }}
                                    >
                                        {column.is_active && __("Complete sprint", "gemboards")}
                                        {!column.is_active && !column.is_completed && __('Start sprint', 'gemboards')}
                                    </Button>
                                </>
                            )}
                        </Box>
                    </Box>

                    {/* Cards area */}

                    <DndContext
                        sensors={sensors}
                        onDragStart={handleDragStart}
                        collisionDetection={closestCenter}
                        onDragEnd={(event) =>
                            handleDragEnd(event, setActiveId, [], dispatch, () => { }, boardId, true, (column?.cards || []))
                        }
                    >
                        {toggleOn && (
                            <>
                                {column?.cards?.length > 0 && (
                                    <Table.Root size="xs" margin={0} mt="6px" >
                                        <Table.Header>
                                            <Table.Row bg="var(--gemboards-secondary-color)" borderBottom="1px solid var(--gemboards-border-color)">
                                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)" p="8px 12px" htmlWidth="52%">{__("Task Name", "gemboards")}</Table.ColumnHeader>
                                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)" p="8px 12px" htmlWidth="10%">{__("Assignees", "gemboards")}</Table.ColumnHeader>
                                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)" p="8px 12px" htmlWidth="10%">{__("Date", "gemboards")}</Table.ColumnHeader>
                                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)" p="8px 12px" htmlWidth="10%">{__("Priority", "gemboards")}</Table.ColumnHeader>
                                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)" p="8px 12px" htmlWidth="10%">{__("Stage", "gemboards")}</Table.ColumnHeader>
                                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)" p="8px 12px" htmlWidth="8%">{__("Point", "gemboards")}</Table.ColumnHeader>
                                            </Table.Row>
                                        </Table.Header>
                                    </Table.Root>
                                )}

                                <SortableContext
                                    id={`Sortable-${column.id}`}
                                    items={(column?.cards ?? []).map((c) => `card-${c.id}`)}
                                    strategy={verticalListSortingStrategy}
                                >
                                    {(column?.cards?.length ?? 0) > 0 ? (
                                        column.cards.map((card, cardIndex) => (
                                            <SortableCard
                                                key={card.id}
                                                card={card}
                                                columnId={column.id}
                                                columnIndex={columnIndex}
                                                cardIndex={cardIndex}
                                                cards={column.cards}
                                                onReorder={handleCardReorder}
                                                openCardId={openCardId}
                                                setOpenCardId={setOpenCardId}
                                                onCardPriorityChange={(priority) =>
                                                    handleUpdateCardPriority(card, priority)
                                                }
                                                setColumns={setColumns}
                                                onCardDateChange={(date) => handleUpdateCardDate(card, date)}
                                            />
                                        ))
                                    ) : (
                                        // This acts as a droppable area for empty columns
                                        <Box
                                            id={`dropzone-${column.id}`}
                                        // data-type="card-container"
                                        // data-column-id={column.id}
                                        // height="60px"
                                        // minH="60px"
                                        // border="2px dashed var(--gemboards-border-color)"
                                        // borderRadius="8px"
                                        // bg="rgba(255,255,255,0.1)"
                                        />
                                    )}
                                </SortableContext>
                            </>
                        )}
                    </DndContext>

                    {openTaskInput && (
                        <ListRow
                            formatDate={formatDate}
                            newTask={newTask}
                            setNewTask={setNewTask}
                            isBacklog={false}
                            isBacklogSprint={true}
                            setCurrentColumnId={setCurrentColumnId}
                            column={column}
                            setOpenTaskInput={setOpenTaskInput}
                        />
                    )}
                </Flex>
            </Flex>

            {!openTaskInput && toggleOn && (
                <Button
                    variant="plain"
                    justifyContent="flex-start"
                    gap="4px"
                    minWidth="auto"
                    height="auto"
                    width="fit-content"
                    padding="4px 8px"
                    margin="8px 0 0 32px"
                    onClick={() => setOpenTaskInput(true)}
                    bg="#fff"
                >
                    <GoPlus /> {__("Add Task", "gemboards")}
                </Button>
            )}
        </Flex>
    );
};
