import React, { useState } from "react";
import { Box, Button, Editable, Flex, Icon, IconButton, Text, } from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import { SortableContext, verticalListSortingStrategy, } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import SortableCard from "@ZBComponents/Card/SortableCard";
import ZBMenu from "@ZBComponents/Chakra/ZBMenu";
import { adjustOpacity } from "../../helper";
import { LuCheck, LuX } from "react-icons/lu";
import { RiArrowLeftSLine } from "react-icons/ri";
import { GoPlus } from "react-icons/go";
import GridRow from "../SingleTaskItems/GridRow";
import { FiCheckSquare } from "react-icons/fi";
import { updateBoard } from "@ZBRedux/slices/BoardSlice/BoardSlice";
import { useDispatch } from "react-redux";
import { showNotification } from "@ZBRedux/slices/notificationSlice/notificationSlice";
import { FaRegTrashAlt } from "react-icons/fa";
import ZenBoardsTooltip from "@ZBComponents/ZenBoardsTooltip";

const SortableColumnGrid = ({ collapse, setCollapse, setNodeRef, column, listeners, attributes, handleDeleteColumn, baseBg, openTaskInput, columnIndex, openCardId, setOpenCardId, transform, transition, isDragging, tabView, handleCardReorder, setOpenTaskInput, formatDate, newTask, setNewTask, setCurrentColumnId, getGridColumnToggleKey, currentBoard }) => {
    const dispatch = useDispatch();
    const isCompletedColumn =
        currentBoard?.board_type === 'scrum' &&
        Number(column?.id) === Number(currentBoard?.completed_column_id);

    const [isEditingTitle, setIsEditingTitle] = useState(false);

    return (
        <Flex
            alignItems="flex-start"
            gap="0px"
            key={`column_${column.id}`}
            ref={setNodeRef}
            style={{
                transform: CSS.Transform.toString(transform),
                transition,
                opacity: isDragging ? 0.5 : 1,
                width: collapse ? '24px' : 'unset',
            }}
            className="zenboards-column"
        >
            {collapse ? (
                <ZenBoardsTooltip content={__("Expand column", 'zenboards')} position="bottom">
                    <Flex
                        onClick={() =>
                            setCollapse((prev) => {
                                const newValue = !prev;
                                localStorage.setItem(getGridColumnToggleKey(column.id), newValue);
                                return newValue;
                            })
                        }
                        {...listeners}
                        cursor="grab"
                        borderRadius="6px"
                        style={{
                            whiteSpace: "nowrap",
                            rotate: "90deg",
                            width: '24px',
                            marginTop: '-8px',
                        }}
                    >
                        <Flex
                            cursor="pointer"
                            gap={2}
                            color="#fff"
                            padding="6px"
                            alignItems="center"
                            borderRadius="6px"
                            whiteSpace="nowrap"
                            bg={adjustOpacity(baseBg, 0.2)}
                        >
                            <Text
                                bg={baseBg}
                                fontWeight="500"
                                fontSize="12px"
                                lineHeight="16px"
                                borderRadius="4px"
                                whiteSpace="nowrap"
                                padding="4px"
                            >
                                {column?.title}
                            </Text>

                            <Text fontSize="12px" fontWeight="500" color={baseBg} lineHeight="16px">{column?.cards?.length === 0 ? 0 : column?.cards?.length}</Text>

                            {isCompletedColumn && <Icon as={FiCheckSquare} rotate="270deg" color="var(--zenboards-font-black)" boxSize="16px" />}
                        </Flex>
                    </Flex>
                </ZenBoardsTooltip>
            ) : (
                <>
                    <Flex
                        borderRadius="6px"
                        p="6px"
                        direction="column"
                        gap="8px"
                        width="264px"
                        mb="40px"
                        bg={adjustOpacity(baseBg, 0.1)}
                        {...listeners}
                    >
                        <Box
                            {...attributes}
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                            cursor="grab"
                            padding="0px"
                            borderRadius="4px"
                            height="32px"
                            bg={adjustOpacity(baseBg, 0.2)}
                        >
                            <Flex align="center" gap="8px">
                                <Editable.Root defaultValue={column?.title || "Click to edit"}>
                                    <Editable.Preview
                                        bg={baseBg}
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
                                        style={{
                                            border: "1px solid var(--zenboards-border-color)",
                                            outline: "none",
                                        }}
                                        onFocus={() => setIsEditingTitle(true)}
                                        onBlur={() => setIsEditingTitle(false)}
                                    />
                                    <Editable.Control mr="8px">
                                        <Editable.CancelTrigger asChild>
                                            <IconButton variant="plain" size="xs" height='auto' padding={1} _hover={{ bg: adjustOpacity(baseBg, 0.1), color: "var(--zenboards-font-black)" }} border={`1px solid ${adjustOpacity(baseBg, 0.1)}`}>
                                                <LuX />
                                            </IconButton>
                                        </Editable.CancelTrigger>
                                        <Editable.SubmitTrigger asChild>
                                            <IconButton variant="plain" size="xs" height='auto' padding={1} _hover={{ bg: adjustOpacity(baseBg, 0.1), color: "var(--zenboards-font-black)" }} border={`1px solid ${adjustOpacity(baseBg, 0.1)}`}>
                                                <LuCheck />
                                            </IconButton>
                                        </Editable.SubmitTrigger>
                                    </Editable.Control>
                                </Editable.Root>

                                {!isEditingTitle && (
                                    <>
                                        <ZenBoardsTooltip content={__("Marked as complete", 'zenboards')} position="right" suffix="mark-complete">
                                            {isCompletedColumn && <Icon as={FiCheckSquare} color="var(--zenboards-font-black)" boxSize="16px" ml={2} />}
                                        </ZenBoardsTooltip>

                                        <Text fontSize="12px" fontWeight="500" lineHeight="16px">{column?.cards?.length > 0 && column?.cards?.length}</Text>
                                    </>
                                )}
                            </Flex>

                            {!isEditingTitle && (
                                <Box display="flex" gap="4px" alignItems="center">
                                    <ZenBoardsTooltip content={__("Collapse column", 'zenboards')} position="left">
                                        <Button
                                            onClick={() =>
                                                setCollapse(prev => {
                                                    const newValue = !prev;
                                                    localStorage.setItem(getGridColumnToggleKey(column.id), newValue);
                                                    return newValue;
                                                })
                                            }
                                            variant="plain"
                                            minWidth="auto"
                                            height="auto"
                                            padding={1}
                                        >
                                            <RiArrowLeftSLine />
                                        </Button>
                                    </ZenBoardsTooltip>

                                    <ZBMenu
                                        btnStyles={{ bg: "transparent" }}
                                        items={currentBoard?.board_type === "scrum" && !isCompletedColumn ? [
                                            {
                                                label: __("Mark as complete", "zenboards"),
                                                value: "mark_complete",
                                                icon: FiCheckSquare,
                                                onClick: () => {
                                                    dispatch(updateBoard({
                                                        id: currentBoard?.id,
                                                        board_title: currentBoard?.board_title ?? currentBoard?.title ?? '',
                                                        completed_column_id: column?.id,
                                                    }))
                                                    dispatch(showNotification({
                                                        message: __(`${column?.title} is marked as complete`, 'zenboards'),
                                                        isShow: true,
                                                        type: 'success'
                                                    }));
                                                },
                                            },
                                            {
                                                label: __("Delete", "zenboards"),
                                                value: "delete",
                                                icon: FaRegTrashAlt,
                                                styles: {
                                                    color: "fg.error",
                                                    _hover: { bg: "bg.error", color: "fg.error" },
                                                },
                                                onClick: () => handleDeleteColumn(column?.id),
                                            },
                                        ] : [
                                            {
                                                label: __("Delete", "zenboards"),
                                                value: "delete",
                                                icon: FaRegTrashAlt,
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
                                            padding={tabView !== "List" && 0}
                                            onClick={() => setOpenTaskInput(true)}
                                        >
                                            <GoPlus />
                                        </Button>
                                    )}
                                </Box>
                            )}
                        </Box>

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
                            ) : column?.cards?.length === 0 ? (
                                <Button
                                    variant="plain"
                                    justifyContent="flex-start"
                                    gap="4px"
                                    minWidth="auto"
                                    height="auto"
                                    width="auto"
                                    padding="4px 8px"
                                    marginTop="0px"
                                    onClick={() => setOpenTaskInput(true)}
                                >
                                    <GoPlus /> {__("Add Task", "zenboards")}
                                </Button>
                            ) : (
                                // This acts as a droppable area for empty columns
                                <Box
                                    id={`dropzone-${column.id}`}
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

                        {openTaskInput && (
                            <GridRow
                                formatDate={formatDate}
                                newTask={newTask}
                                setNewTask={setNewTask}
                                setCurrentColumnId={setCurrentColumnId}
                                column={column}
                                setOpenTaskInput={setOpenTaskInput}
                            />
                        )}

                        {!openTaskInput && column?.cards?.length !== 0 && (
                            <Button
                                variant="plain"
                                justifyContent="flex-start"
                                gap="4px"
                                minWidth="auto"
                                height="auto"
                                width="auto"
                                padding="4px 8px"
                                marginTop="0px"
                                onClick={() => setOpenTaskInput(true)}
                            >
                                <GoPlus /> {__("Add Task", "zenboards")}
                            </Button>
                        )}
                    </Flex>
                </>
            )}
        </Flex>
    );
};

export default SortableColumnGrid;
