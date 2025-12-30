import React from "react";
import { __ } from "@wordpress/i18n";
import { Box, Button, Flex, Table, Text } from "@chakra-ui/react";
import { closestCenter, DndContext, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { GoPlus } from "react-icons/go";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { useCallback } from "react";
import SortableCard from "@GemBoardsComponents/Card/SortableCard";
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";
import { updateCard } from "@GemBoardsRedux/slices/BoardSlice/cards/cards";
import { setTaskPriority } from "@GemBoardsRedux/slices/BoardSlice/TaskDetailsActions/TaskDetailsActions";
import ListRow from "../../components/SingleTaskItems/ListRow";
import SprintManagement from "../BacklogSprints/SprintManagement";
import { useParams } from "react-router-dom";
import { useRef } from "react";
import { useEffect } from "react";
import { getBoard } from "@GemBoardsRedux/slices/BoardSlice/BoardSlice";
import { handleDragEnd as handleBacklogDragEnd } from "../../helper";
import { areColumnsEqual, is_pro } from "@GemBoardsUtils/helper";
import BacklogSprint from "../BacklogSprints";
import ListTabSkeleton from "@GemBoardsComponents/Skeletons/ListTabSkeleton";
import { upgradeProModal } from "@GemBoardsRedux/slices/upgradeToProSlice/upgradeToProSlice";
import UpgradeToProBox from "@GemBoardsComponents/GemBoardProTags/UpgradeToProBox";

/**
 * ListTab Component
 * Handles vertical column sorting and nested card sorting within columns.
 */
export default function Backlog() {
    const { scrumBoards } = useSelector((state) => state.boards);
    const isUpgradeModalOpen = useSelector(state => state.upgradeToPro?.show_upgrade_modal || false);
    const [isLoading, setIsLoading] = useState(false);
    const [currentColumnId, setCurrentColumnId] = useState(null);
    const [sprintOpenCardId, setSprintOpenCardId] = useState(null);
    const [openTaskInput, setOpenTaskInput] = useState(false);
    const [openSprintModal, setOpenSprintModal] = useState(false);
    const [isNew, setIsNew] = useState(false);
    const [showProModal, setShowProModal] = useState(false);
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
        if (!is_pro) {
            setShowProModal(true);
        }
        if (matchedBoard && matchedSprints.length > 0) return;
        // if ((matchedBoard && matchedSprints.length > 0) || !is_pro) return;
        setIsLoading(true);
        dispatch(getBoard(urlBoardId)).then(({ payload }) => {
            const incoming = payload?.sprints || [];
            allColumnsRef.current = incoming;
            setColumns(incoming);
            // Todo: call fetch project member
            // dispatch(getMemberListOfBoard(urlBoardId)).then(() => {
            // })
            setIsLoading(false);
        });
    }, [urlBoardId]);

    if (!is_pro) {
        useEffect(() => {
            dispatch(upgradeProModal(true));
        }, []);

        if (!isUpgradeModalOpen) {
            return <UpgradeToProBox height="calc(100vh - 170px)" />;
        }

        return null;
    }

    useEffect(() => {
        if (!areColumnsEqual(matchedSprints, allColumnsRef.current)) {
            allColumnsRef.current = matchedSprints;
            setColumns(matchedSprints);
        }
    }, [matchedSprints]);

    const getColumnToggleKey = (id) => `zb-backlog-create-${id}`;
    const [toggleOn, setToggleOn] = useState(() => {
        const toggleState = localStorage.getItem(getColumnToggleKey(`backlog-${matchedBoard?.id}`));
        return toggleState === null ? true : toggleState === "true";
    });

    const handleDragStart = useCallback((event) => {
        setActiveId(event.active.id);
    }, []);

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

    const handleUpdateCardDate = (card, date) => {
        const updatedTask = {
            id: card.task_id,
            title: card.title,
            content: card.description,
            excerpt: "",
            card_data: {
                board_id: card.board_id ?? matchedBoard?.id,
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
                board_id: matchedBoard?.id,
                column_id: 0,
                sprint_id: 0,
            })
        );
    };

    return (
        <>
            {isLoading ? (
                <ListTabSkeleton />
            ) : (
                <Box overflowY="auto">
                    <Flex
                        direction="column"
                        padding="16px 12px 16px 16px"
                        gap="24px"
                        alignItems="flex-start"
                        height="calc(100vh - 193px)"
                        mb="40px"
                        className="gemboards-tab-backlog"
                    >
                        <Flex width="100%" alignItems="flex-start" gap="4px" >
                            <Button
                                onClick={() =>
                                    setToggleOn((prev) => {
                                        const newValue = !prev;
                                        localStorage.setItem(getColumnToggleKey(`backlog-${matchedBoard?.id}`), newValue);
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
                                direction="column"
                                width="100%"
                            >
                                {/* Column header */}
                                <Flex
                                    alignItems="center"
                                    padding="4px"
                                    borderRadius="4px"
                                    height="32px"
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
                                            {__("Backlog", "gemboards")}
                                        </Text>
                                        {/* todo: backlog count */}
                                        <Text m={0} fontSize="0.75rem">
                                            {__(`${backlogCards?.length}`, "gemboards")}
                                        </Text>

                                        {!openTaskInput ? (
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
                                        ) : null}
                                    </Flex>
                                    
                                    <Button
                                        gap="4px"
                                        minWidth="auto"
                                        height="auto"
                                        bg="white"
                                        color="#454f59"
                                        border="1px solid #e0e4e8"
                                        onClick={() => {
                                            setOpenSprintModal(true);
                                            setIsNew(true);
                                        }}
                                    >
                                        {__("Create Sprint", "gemboards")}
                                    </Button>
                                </Flex>

                                {toggleOn ? (<>
                                    {backlogCards?.length > 0 && (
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

                                    <DndContext
                                        sensors={sensors}
                                        onDragStart={handleDragStart}
                                        collisionDetection={closestCenter}
                                        onDragEnd={(event) =>
                                            handleBacklogDragEnd(event, setActiveId, [], dispatch, () => { }, urlBoardId, false, true, backlogCards)
                                        }
                                    >
                                        <SortableContext
                                            id={`Sortable-${matchedBoard?.id}`}
                                            items={(backlogCards ?? []).map((c) => `card-${c.id}`)}
                                            strategy={verticalListSortingStrategy}
                                        >
                                            {(backlogCards?.length ?? 0) > 0 ? (
                                                backlogCards.map((card, cardIndex) => (
                                                    <SortableCard
                                                        key={card.id}
                                                        card={card}
                                                        columnId={0}
                                                        columnIndex={0}
                                                        cardIndex={cardIndex}
                                                        isBacklog={true}
                                                        cards={backlogCards}
                                                        openCardId={openCardId}
                                                        setOpenCardId={setOpenCardId}
                                                        onCardPriorityChange={(priority) =>
                                                            handleUpdateCardPriority(card, priority)
                                                        }
                                                        onCardDateChange={(date) => handleUpdateCardDate(card, date)}
                                                        setColumns={setColumns}
                                                    />
                                                ))
                                            ) : !openTaskInput && backlogCards?.length === 0 ? (
                                                <>
                                                    <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="#161A1D" textAlign="center" p="14px" width="100%" border="1px dashed var(--gemboards-border-color)" borderRadius="4px" m="10px 0" bg="#fff">
                                                        {__("Your backlog is empty", "gemboards")}
                                                    </Text>
                                                    <Button
                                                        variant="plain"
                                                        justifyContent="flex-start"
                                                        gap="4px"
                                                        minWidth="auto"
                                                        height="auto"
                                                        width="fit-content"
                                                        padding="4px 8px"
                                                        marginTop="0px"
                                                        onClick={() => setOpenTaskInput(true)}
                                                        bg="#fff"
                                                    >
                                                        <GoPlus /> {__("Add Task", "gemboards")}
                                                    </Button>
                                                </>
                                            ) : (
                                                // This acts as a droppable area for empty columns
                                                <Box
                                                    id={`dropzone-${backlogCards.id}`}
                                                    // data-type="card-container"
                                                    // data-column-id={backlogCards.id}
                                                    // height="60px"
                                                    // minH="60px"
                                                    // border="2px dashed var(--gemboards-border-color)"
                                                    // borderRadius="8px"
                                                    // bg="rgba(255,255,255,0.1)"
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

                                {!openTaskInput && toggleOn && backlogCards?.length !== 0 ? (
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
                                        bg="#fff"
                                    >
                                        <GoPlus /> {__("Add Task", "gemboards")}
                                    </Button>
                                ) : null}
                            </Flex>
                        </Flex>

                        <Flex gap="24px" direction="column" width="full">
                            {Boolean(columns?.length) && columns.map((column, columnIndex) => (
                                <BacklogSprint
                                    key={column?.id}
                                    index={columnIndex}
                                    column={column}
                                    columns={columns}
                                    setColumns={setColumns}
                                    setCurrentColumnId={setCurrentColumnId}
                                    openCardId={sprintOpenCardId}
                                    setOpenCardId={setSprintOpenCardId}
                                    setOpenSprintModal={setOpenSprintModal}
                                    sensors={sprintSensors}
                                    handleDragStart={handleDragStart}
                                    setActiveId={setActiveId}
                                />
                            ))}
                        </Flex>

                        {/* sprint Modal */}
                        {openSprintModal && (
                            <SprintManagement
                                isOpen={openSprintModal}
                                onClose={() => setOpenSprintModal(false)}
                                currentColumnId={currentColumnId}
                                currentBoard={matchedBoard}
                                isNew={isNew}
                                setIsNew={setIsNew}
                            />
                        )}
                    </Flex>
                </Box>
            )}
        </>
    );
};
