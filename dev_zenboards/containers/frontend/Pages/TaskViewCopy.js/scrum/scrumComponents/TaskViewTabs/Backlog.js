import React from "react";
import { __ } from "@wordpress/i18n";
import { Box, Button, Flex, Icon, Text } from "@chakra-ui/react";
import { closestCenter, DndContext, PointerSensor, rectIntersection, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import AddColumnListForm from "../../../components/AddColumnListForm";
import SortableColumn from "../../../components/SortableColumn/SortableColumn";
import { GoPlus } from "react-icons/go";
import BacklogCard from "../backlog";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { useCallback } from "react";
import ListRow from "@ZBContainers/frontend/Pages/TaskView/SingleTaskItems/ListRow";
import SortableCard from "@ZBComponents/Card/SortableCard";


/**
 * ListTab Component
 * Handles vertical column sorting and nested card sorting within columns.
 */
const Backlog = () => {
    const { scrumBoards } = useSelector((state) => state.boards);
    const [openTaskInput, setOpenTaskInput] = useState(false);
    const [showCards, setShowCards] = useState(true);
    const [newTask, setNewTask] = useState({
        title: "",
        assignees: [],
        priority: "",
        dueDate: null,
    });
    const [activeId, setActiveId] = useState(null);
    const [openCardId, setOpenCardId] = useState(null);

    const dispatch = useDispatch();
    const pointerSensor = useSensor(PointerSensor, {
        activationConstraint: {
            distance: 8,
        },
    });
    const sensors = useSensors(pointerSensor);
    const boardId = window.location.pathname.split('/')[3];
    const currentBoard = scrumBoards?.find((item) => Number(item.id) === Number(boardId));
    const backlogCards = currentBoard?.backlog_cards ?? [];

    const handleDragStart = useCallback((event) => {
        setActiveId(event.active.id);
    }, []);

    const handleDragEnd = useCallback((event) => {
        const { active, over } = event;

        if (active.id !== over?.id) {
            const oldIndex = backlogCards.findIndex(card => `card-${card.id}` === active.id);
            const newIndex = backlogCards.findIndex(card => `card-${card.id}` === over.id);

            if (oldIndex !== -1 && newIndex !== -1) {
                const newCardOrder = arrayMove(backlogCards, oldIndex, newIndex);

                // dispatch(reorderBacklogCards({ boardId: currentBoard.id, newCardOrder }));
            }
        }
        setActiveId(null);
    }, [backlogCards, currentBoard?.id]);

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

    const handleCreateSprint = (e) => {
        e.preventDefault();

    }

    const handleCardReorder = () => {

    }

    return (
        <Box overflowY="auto">
            <Flex
                direction="column"
                padding="16px 12px 16px 16px"
                gap="16px"
                alignItems="flex-start"
                height="calc(100vh - 196px)"
            >
                <Flex width="100%" alignItems="flex-start" gap="4px" >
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
                                    {__(`${0}`, "zenboards")}
                                </Text>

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
                            </Flex>
                            <Button
                                gap="4px"
                                minWidth="auto"
                                height="auto"
                                bg="white"
                                color="#454f59"
                                border="1px solid #e0e4e8"
                                onClick={handleCreateSprint}
                            >
                                {__("Create Sprint", "zenboards")}
                            </Button>
                        </Flex>

                        <DndContext
                            sensors={sensors}
                            onDragStart={handleDragStart}
                            collisionDetection={closestCenter}
                            onDragEnd={handleDragEnd}
                        >
                            {/* {currentBoard?.backlog_cards?.length  > 0 && (
                        <ZBTable data={tableHeaderData} margin="0 !important" isBodyHide />
                    )} */}

                            <SortableContext
                                id={`Sortable-${currentBoard.id}`}
                                items={(backlogCards ?? []).map((c) => `card-${c.id}`)}
                                strategy={verticalListSortingStrategy}
                            >
                                {(backlogCards?.length ?? 0) > 0 ? (
                                    backlogCards.map((card, cardIndex) => (
                                        <SortableCard
                                            key={card.id}
                                            card={card}
                                            columnId={currentBoard.id}
                                            columnIndex={0}
                                            cardIndex={cardIndex}
                                            cards={backlogCards}
                                            onReorder={handleCardReorder}
                                            openCardId={openCardId}
                                            setOpenCardId={setOpenCardId}
                                        // onCardPriorityChange={(priority) =>
                                        //     handleUpdateCardPriority(card, priority)
                                        // }
                                        // onCardDateChange={(date) => handleUpdateCardDate(card, date)}
                                        />
                                    ))
                                ) : (
                                    // This acts as a droppable area for empty columns
                                    <Box
                                        id={`dropzone-${currentBoard.id}`}
                                        data-type="card-container"
                                        data-column-id={column.id}
                                        height="60px"
                                        minH="60px"
                                        border="2px dashed var(--zenboards-border-color)"
                                        borderRadius="8px"
                                        bg="rgba(255,255,255,0.1)"
                                    />
                                )}

                            </SortableContext>
                        </DndContext>

                        {/* Add new task row */}
                        {openTaskInput && (
                            <ListRow
                                formatDate={formatDate}
                                newTask={newTask}
                                setNewTask={setNewTask}
                                isBacklog={true}
                                // setCurrentColumnId={setCurrentColumnId}
                                column={{}}
                                setOpenTaskInput={setOpenTaskInput}
                            />
                        )}

                        {!openTaskInput && showCards && (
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


            </Flex>
        </Box>
    );
};

export default Backlog;
