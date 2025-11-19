import React from "react";
import { __ } from "@wordpress/i18n";
import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { closestCenter, DndContext, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { GoPlus } from "react-icons/go";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { useCallback } from "react";
import SortableCard from "@ZBComponents/Card/SortableCard";
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";
import ZBTable from "@ZBComponents/Chakra/ZBTable";
import { sortCardOrder, updateCard } from "@ZBRedux/slices/BoardSlice/cards/cards";
import { setTaskPriority } from "@ZBRedux/slices/BoardSlice/TaskDetailsActions/TaskDetailsActions";
import ListRow from "../../../components/SingleTaskItems/ListRow";
import BacklogSprints from "../BacklogSprints";
import CreateSprint from "../BacklogSprints/CreateSprint";
import { tableHeaderData } from "../helper";
import { useParams } from "react-router-dom";
import { useRef } from "react";
import { useEffect } from "react";
import { getBoard } from "@ZBRedux/slices/BoardSlice/BoardSlice";
import { getMemberListOfBoard } from "@ZBRedux/slices/BoardSlice/boardMember/boardMember";
import { handleDragEnd as handleSprintDragEnd } from "../../../helper";
import { areColumnsEqual } from "@ZBUtils/helper";

/**
 * ListTab Component
 * Handles vertical column sorting and nested card sorting within columns.
 */
export default function Backlog() {
    const { scrumBoards } = useSelector((state) => state.boards);
    const [isLoading, setIsLoading] = useState(false);
    const [activeCard, setActiveCard] = useState(null);
    const [activeColumn, setActiveColumn] = useState(null);
    const [openColumnInput, setOpenColumnInput] = useState(false);
    const [isOpenTaskDrawer, setIsOpenTaskDrawer] = useState(false);
    const [OpenMemberDrawer, setOpenMemberDrawer] = useState(false); // tod: work on task filter
    const [currentColumnId, setCurrentColumnId] = useState(null);
    const [sprintOpenCardId, setSprintOpenCardId] = useState(null);
    const [openTaskInput, setOpenTaskInput] = useState(false);
    const [openSprintModal, setOpenSprintModal] = useState(false);
    const [newTask, setNewTask] = useState({
        title: "",
        assignees: [],
        priority: "",
        dueDate: null,
    });
    const [activeId, setActiveId] = useState(null);
    const [openCardId, setOpenCardId] = useState(null);

    const dispatch = useDispatch();
    const { boardId: urlBoardId } = useParams();
    const sensors = useSensors(useSensor(PointerSensor, {
        activationConstraint: {
            distance: 8,
        },
    }));
    const sprintSensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: { distance: 5 },
        })
    );

    const matchedBoard = scrumBoards.find((item) => Number(item.id) === Number(urlBoardId));
    const backlogCards = matchedBoard?.backlog_cards ?? [];
    const matchedSprints = matchedBoard?.sprints ?? [];
    const [columns, setColumns] = useState(matchedSprints);
    const allColumnsRef = useRef(matchedSprints);

    useEffect(() => {
        if (matchedBoard && matchedSprints.length > 0) return;
        setIsLoading(true);
        dispatch(getBoard(urlBoardId)).then(({ payload }) => {
            const incoming = payload?.sprints || [];
            allColumnsRef.current = incoming;
            setColumns(incoming);
            dispatch(getMemberListOfBoard(urlBoardId)).then(() => {
                setIsLoading(false);
            });
        });
    }, [urlBoardId]);

    useEffect(() => {
        if (!matchedBoard?.sprints?.length) return;
        if (areColumnsEqual(matchedSprints, allColumnsRef.current)) {
            allColumnsRef.current = matchedSprints;
            setColumns(matchedSprints);
        }
    }, [matchedSprints]);

    const handleSprintDragStart = (event) => {
        const { active } = event;
        const { id } = active;

        // Card overlay
        const foundCard = matchedSprints
            .flatMap((col) => col.cards)
            .find((card) => `card-${card.id}` === id);

        if (foundCard) setActiveCard(foundCard);

        if (String(id).startsWith('column-')) {
            const col = matchedSprints.find((c) => `column-${c.id}` === String(id));
            if (col) setActiveColumn(col);
        }
    };

    const getColumnToggleKey = (id) => `zenboard-column-toggle-${id}`;
    const [toggleOn, setToggleOn] = useState(() => {
        const toggleState = localStorage.getItem(getColumnToggleKey(`backlog-${matchedBoard.id}`));
        return toggleState === null ? false : toggleState === "true";
    });

    const handleDragStart = useCallback((event) => {
        setActiveId(event.active.id);
    }, []);

    const handleDragEnd = useCallback((event) => {
        const { active, over } = event;

        if (active.id !== over?.id) {
            const oldIndex = backlogCards.findIndex(card => `card-${card.id}` === active.id);
            const newIndex = backlogCards.findIndex(card => `card-${card.id}` === over.id);

            if (oldIndex !== -1 && newIndex !== -1) {
                let newCardOrder = arrayMove(backlogCards, oldIndex, newIndex);
                newCardOrder = newCardOrder.map((card, index) => ({ ...card, sort_order: index + 1 }));
                dispatch(sortCardOrder({ board_id: matchedBoard.id, cards: newCardOrder }));
            }
        }
        setActiveId(null);
    }, [backlogCards, matchedBoard?.id]);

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

    const handleCardReorder = () => {

    }

    const handleUpdateCardDate = (card, date) => {
        const updatedTask = {
            id: card.task_id,
            title: card.title,
            content: card.description,
            excerpt: "",
            card_data: {
                board_id: card.board_id ?? matchedBoard.id,
                column_id: 0,
                due_date: date,
                sort_order: card.sort_order || 0,
                sprint_id: card.sprint_id || 0,
                archived: card.archived || false,
            },
        };

        dispatch(updateCard(updatedTask));
    };

    const handleUpdateCardPriority = (card, priority) => {
        dispatch(
            setTaskPriority({
                task_id: card.task_id,
                priority,
                board_id: matchedBoard.id,
                column_id: 0,
                sprint_id: 0,
            })
        );
    };

    const backLogSprintProps = {
        handleSprintDragEnd: (event) => handleSprintDragEnd(event, setActiveCard, matchedSprints, dispatch, setColumns, urlBoardId),
        handleSprintDragStart,
        sprintSensors,
        setActiveColumn,
        setActiveCard,
        sprintOpenCardId,
        setSprintOpenCardId,
        activeCard,
        activeColumn,
        setOpenColumnInput,
        openColumnInput,
        setCurrentColumnId,
        setColumns,
        matchedBoard,
        columns,
        setOpenSprintModal
    };

    return (
        <Box overflowY="auto">
            <Flex
                direction="column"
                padding="16px 12px 16px 16px"
                gap="36px"
                alignItems="flex-start"
                height="calc(100vh - 196px)"
            >
                <Flex width="100%" alignItems="flex-start" gap="4px" >
                    <Button
                        onClick={() =>
                            setToggleOn((prev) => {
                                const newValue = !prev;
                                localStorage.setItem(getColumnToggleKey(`backlog-${matchedBoard.id}`), newValue);
                                return newValue;
                            })
                        }
                        variant="plain"
                        minWidth="auto"
                        height="auto"
                        padding={1}
                        marginTop="6px"
                        _hover={{ bg: "var(--zenboards-secondary-color)" }}
                    >
                        {toggleOn ? <RiArrowUpSLine /> : <RiArrowDownSLine />}
                    </Button>

                    <Flex
                        borderRadius="6px"
                        direction="column"
                        width="100%"
                        gap={3}
                    >
                        {/* Column header */}
                        <Flex
                            alignItems="center"
                            padding="4px"
                            borderRadius="4px"
                            height="40px"
                            bg="#f6f7f8"
                            width="full"
                            justifyContent="space-between"
                        >
                            <Flex
                                gap="12px"
                                alignItems="center"
                                width="full"
                            >
                                <Text bg="#e0e4e8" padding="4px 8px" borderRadius="4px" color="#586774" m={0} fontSize="0.75rem">
                                    {__("Backlog", "zenboards")}
                                </Text>
                                {/* todo: backlog count */}
                                <Text m={0} fontSize="0.75rem">
                                    {__(`${backlogCards?.length}`, "zenboards")}
                                </Text>

                                {!openTaskInput ? (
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
                                ) : null}
                            </Flex>
                            <Button
                                gap="4px"
                                minWidth="auto"
                                height="auto"
                                bg="white"
                                color="#454f59"
                                border="1px solid #e0e4e8"
                                onClick={() => setOpenSprintModal(true)}
                            >
                                {__("Create Sprint", "zenboards")}
                            </Button>
                        </Flex>

                        {toggleOn ? (<>
                            {backlogCards?.length > 0 && (
                                <ZBTable data={tableHeaderData} margin="0 !important" isBodyHide />
                            )}

                            <DndContext
                                sensors={sensors}
                                onDragStart={handleDragStart}
                                collisionDetection={closestCenter}
                                onDragEnd={handleDragEnd}
                            >
                                <SortableContext
                                    id={`Sortable-${matchedBoard.id}`}
                                    items={(backlogCards ?? []).map((c) => `card-${c.id}`)}
                                    strategy={verticalListSortingStrategy}
                                >
                                    {(backlogCards?.length ?? 0) > 0 ? (
                                        backlogCards.map((card, cardIndex) => (
                                            <SortableCard
                                                key={card.id}
                                                card={card}
                                                columnId={matchedBoard.id}
                                                columnIndex={0}
                                                cardIndex={cardIndex}
                                                isBacklog={true}
                                                cards={backlogCards}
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
                                            id={`dropzone-${matchedBoard.id}`}
                                            data-type="card-container"
                                            data-column-id={0}
                                            height="60px"
                                            minH="60px"
                                            border="2px dashed var(--zenboards-border-color)"
                                            borderRadius="8px"
                                            bg="rgba(255,255,255,0.1)"
                                        />
                                    )}

                                </SortableContext>
                            </DndContext>
                        </>) : null}

                        {/* Add new task row */}
                        {openTaskInput ? (
                            <ListRow
                                formatDate={formatDate}
                                newTask={newTask}
                                setNewTask={setNewTask}
                                isBacklog={true}
                                backlogCards={backlogCards}
                                setOpenTaskInput={setOpenTaskInput}
                            />
                        ) : null}

                        {!openTaskInput ? (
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
                        ) : null}
                    </Flex>
                </Flex>

                <BacklogSprints
                    {...backLogSprintProps}
                />

                {/* sprint Modal */}
                {openSprintModal && (
                    <CreateSprint
                        isOpen={openSprintModal}
                        onClose={() => setOpenSprintModal(false)}
                        currentColumnId={currentColumnId}
                        currentBoard={matchedBoard}
                    />
                )}
            </Flex>
        </Box>
    );
};