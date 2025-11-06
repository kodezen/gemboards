import React from 'react';
import { __ } from '@wordpress/i18n';
import { tableHeaderData } from './helper';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from "@dnd-kit/utilities";
import { useState } from 'react';
import { deleteColumn } from '@ZBRedux/slices/BoardSlice/columns/columns';
import { setTaskPriority } from '@ZBRedux/slices/BoardSlice/TaskDetailsActions/TaskDetailsActions';
import { updateCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import { Box, Button, Editable, Flex, Icon, IconButton } from '@chakra-ui/react';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
import { primaryBtn } from '../../../../../../../assets/scss/chakra';
import ZBTable from '@ZBComponents/Chakra/ZBTable';
import SortableCard from '@ZBComponents/Card/SortableCard';
import ListRow from '../SingleTaskItems/ListRow';
// icons
import { RiArrowDownSLine, RiArrowUpSLine } from 'react-icons/ri';
import { RxDragHandleDots2 } from 'react-icons/rx';
import { LuArchive, LuCheck } from 'react-icons/lu';
import { GoPlus } from 'react-icons/go';
import { updateSprint } from '@ZBRedux/slices/BoardSlice/sprints/sprints';

export default function SprintSortableColumn({
    index: columnIndex,
    column = {},
    columns = [],
    setColumns,
    setCurrentColumnId,
    openCardId,
    setOpenCardId,
    setOpenSprintModal,
}) {
    const { boardId } = useParams();
    const { data: kanabanBoards, scrumBoards } = useSelector((state) => state.boards);
    const currentBoard = [...kanabanBoards, ...scrumBoards].find(
        (item) => Number(item?.id) === Number(boardId)
    );

    const dispatch = useDispatch();

    /** DnD setup for the column itself */
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: `column-${column.id}`,
        data: {
            type: "column",
            columnId: column.id,
        },
    });

    const getColumnToggleKey = (id) => `zenboard-column-toggle-${id}`;
    const [toggleOn, setToggleOn] = useState(() => {
        const toggleState = localStorage.getItem(getColumnToggleKey(column.id));
        return toggleState === null ? false : toggleState === "true";
    });

    const [openTaskInput, setOpenTaskInput] = useState(false);
    const [newTask, setNewTask] = useState({
        title: "",
        assignees: [],
        priority: "",
        dueDate: null,
    });

    const handleDeleteColumn = (column_id) => {
        dispatch(deleteColumn({ column_id, board_id: currentBoard?.id }));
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
        const {cards, ...restCol} = column;
        dispatch(updateSprint({
            ...restCol,
            title: nextValue
        }));
    }

    return (
        <Flex
            width="100%"
            alignItems="flex-start"
            gap="4px"
            key={`column_${column.id}`}
            ref={setNodeRef}
            style={{
                transform: CSS.Transform.toString(transform),
                transition,
                opacity: isDragging ? 0.5 : 1,
            }}
        >
            <Icon
                {...listeners}
                aria-label="drag"
                as={RxDragHandleDots2}
                size="sm"
                variant="ghost"
                color="gray.500"
                cursor="grab"
                zIndex="10"
                marginTop="6px"
                _hover={{ bg: 'transparent', color: 'gray.700' }}
                _active={{ cursor: 'grabbing' }}
            />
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
                _hover={{ bg: "var(--zenboards-secondary-color)" }}
            >
                {toggleOn ? <RiArrowUpSLine /> : <RiArrowDownSLine />}
            </Button>

            <Flex
                borderRadius="6px"
                p={0}
                direction="column"
                gap={0}
                width="100%"
                bg="transparent"
            >
                {/* Column header */}
                <Box
                    {...attributes}
                    display="flex"
                    justifyContent={"space-between"}
                    alignItems="center"
                    cursor="grab"
                    padding="4px"
                    borderRadius="4px"
                    height="32px"
                    bg="#DCFFF1"
                >
                    <Flex
                        justifyContent="space-between"
                        alignItems="center"
                        gap="8px"
                    >

                        <Icon
                            {...listeners}
                            aria-label="drag"
                            as={RxDragHandleDots2}
                            size="sm"
                            variant="ghost"
                            color="gray.500"
                            cursor="grab"
                            zIndex="10"
                            _hover={{ bg: 'transparent', color: 'gray.700' }}
                            _active={{ cursor: 'grabbing' }}
                        />

                        <Editable.Root defaultValue={column?.title || "Click to edit"}>
                            <Editable.Preview
                                bg="#BAF3DB"
                                color="#1F845A"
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
                                        label: __("Delete", "zenboards"),
                                        value: "delete",
                                        icon: <LuArchive />,
                                        styles: {
                                            color: "fg.error",
                                            fontWeight: "600",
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
                                >
                                    <GoPlus /> {__("Add Task", "zenboards")}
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
                        {column.is_active && __("Complete sprint", "zenboards")}
                        {!column.is_active && !column.is_completed && __('Start sprint', 'zenboards')}
                    </Button>
                </Box>

                {/* Cards area */}
                {toggleOn && (
                    <>
                        {column?.cards?.length > 0 && (
                            <ZBTable data={tableHeaderData}
                                // margin="0 0 0 -45px !important"
                                isBodyHide
                            />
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
                                // border="2px dashed var(--zenboards-border-color)"
                                // borderRadius="8px"
                                // bg="rgba(255,255,255,0.1)"
                                />
                            )}

                        </SortableContext>
                    </>
                )}

                {openTaskInput && (
                    <ListRow
                        formatDate={formatDate}
                        newTask={newTask}
                        setNewTask={setNewTask}
                        isBacklog={true}
                        isBacklogSprint={true}
                        setCurrentColumnId={setCurrentColumnId}
                        column={column}
                        setOpenTaskInput={setOpenTaskInput}
                    />
                )}

                {!openTaskInput && toggleOn && (
                    <Button
                        variant="plain"
                        justifyContent="flex-start"
                        gap="4px"
                        minWidth="auto"
                        height="auto"
                        width="fit-content"
                        padding="4px 8px"
                        marginTop="8px"
                        onClick={() => setOpenTaskInput(true)}
                    >
                        <GoPlus /> {__("Add Task", "zenboards")}
                    </Button>
                )}
            </Flex>
        </Flex>
    );
};
