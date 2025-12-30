import React, { useState } from "react";
import { Box, Button, Editable, Flex, Icon, IconButton, Input, InputGroup, Text, } from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import { SortableContext, verticalListSortingStrategy, } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import SortableCard from "@GemBoardsComponents/Card/SortableCard";
import ZBMenu from "@GemBoardsComponents/Chakra/GemBoardMenu";
import { adjustOpacity } from "../../helper";
import { LuCheck, LuX } from "react-icons/lu";
import { RiArrowLeftSLine } from "react-icons/ri";
import { GoPlus } from "react-icons/go";
import GridRow from "../SingleTaskItems/GridRow";
import { FiCheckSquare } from "react-icons/fi";
import { updateBoard } from "@GemBoardsRedux/slices/BoardSlice/BoardSlice";
import { useDispatch } from "react-redux";
import { showNotification } from "@GemBoardsRedux/slices/notificationSlice/notificationSlice";
import { FaRegTrashAlt } from "react-icons/fa";
import GemBoardsTooltip from "@GemBoardsComponents/GemBoardsTooltip";
import { commonInput } from "../../../../../../../assets/scss/chakra";
import { AiOutlineEnter } from "react-icons/ai";
import { IoClose } from "react-icons/io5";
import { updateColumn } from "@GemBoardsRedux/slices/BoardSlice/columns/columns";

const SortableColumnGrid = ({ collapse, setCollapse, setNodeRef, column, listeners, attributes, handleDeleteColumn, baseBg, openTaskInput, columnIndex, openCardId, setOpenCardId, transform, transition, isDragging, tabView, handleCardReorder, setOpenTaskInput, formatDate, newTask, setNewTask, setCurrentColumnId, getGridColumnToggleKey, currentBoard }) => {
    const dispatch = useDispatch();
    const isCompletedColumn = currentBoard?.board_type === 'scrum' && Number(column?.id) === Number(currentBoard?.completed_column_id);

    const [isEditingTitle, setIsEditingTitle] = useState({
        isEditing: false,
        title: null
    });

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
            className="gemboards-column"
            bg="#fff"
            mb="40px"
            borderRadius="6px"
        >
            {collapse ? (
                <GemBoardsTooltip content={__("Expand column", 'gemboards')} position="bottom">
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
                            marginTop: '-6px',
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
                            bg="#FFF"
                            // bg={adjustOpacity(baseBg, 0.2)}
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

                            {isCompletedColumn && <Icon as={FiCheckSquare} rotate="270deg" color="var(--gemboards-font-black)" boxSize="16px" />}
                        </Flex>
                    </Flex>
                </GemBoardsTooltip>
            ) : (
                <>
                    <Flex
                        borderRadius="6px"
                        p="6px"
                        direction="column"
                        gap="8px"
                        width="264px"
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
                            {isEditingTitle?.isEditing ? (
                                <InputGroup
                                    endElement={
                                        <Flex gap={1}>
                                            <IconButton size="xs" p={1} height="auto" minWidth="auto" bg={adjustOpacity(baseBg, 0.1)} color="var(--gemboards-font-black)" _hover={{ bg: "var(--gemboards-secondary-color)", color: "var(--gemboards-font-black)" }} onClick={() => setIsEditingTitle({
                                                isEditing: false,
                                                title: null
                                            })}>
                                                <Icon as={IoClose} boxSize="12px" />
                                            </IconButton>
                                            <IconButton size="xs" p={1} height="auto" minWidth="auto" bg="var(--gemboards-primary-color)" color="#fff" _hover={{ opacity: 0.9 }}
                                                onClick={() => {
                                                    dispatch(updateColumn({
                                                        id: column.id,
                                                        board_id: column.board_id,
                                                        column_title: isEditingTitle.title,
                                                        column_color: column?.color,
                                                        sort_order: column.sort_order,
                                                    }))
                                                    setIsEditingTitle({
                                                        isEditing: false,
                                                        title: null
                                                    })
                                                }}
                                            >
                                                <Icon as={AiOutlineEnter} boxSize="12px" />
                                            </IconButton>
                                        </Flex>
                                    }
                                >

                                    <Input placeholder={"Click to edit"} size="xs" {...commonInput} height="26px" p={0}
                                        value={isEditingTitle?.title}
                                        onChange={e => {
                                            setIsEditingTitle({
                                                ...isEditingTitle,
                                                title: e.target.value
                                            })
                                        }}
                                        onKeyDown={e => {
                                            if (e.key === 'Enter') {
                                                dispatch(updateColumn({
                                                    id: column.id,
                                                    board_id: column.board_id,
                                                    column_title: isEditingTitle.title,
                                                    column_color: column?.color,
                                                    sort_order: column.sort_order,
                                                }))
                                                setIsEditingTitle({
                                                    isEditing: false,
                                                    title: null
                                                })
                                            }
                                        }}
                                    />
                                </InputGroup>
                            ) : (
                                <>
                                    <Flex alignItems="center" gap="8px">
                                        <Text
                                            bg={baseBg}
                                            color="#FFF"
                                            fontWeight="500"
                                            fontSize="12px"
                                            lineHeight="16px"
                                            borderRadius="4px"
                                            whiteSpace="nowrap"
                                            padding="4px"
                                            onClick={() => setIsEditingTitle({
                                                isEditing: !isEditingTitle.isEditing,
                                                title: column.title
                                            })}
                                            cursor="pointer"
                                        >
                                            {column?.title}
                                        </Text>

                                        {isCompletedColumn ? (
                                            <GemBoardsTooltip content={__("Marked as complete", 'gemboards')} position="right" suffix="mark-complete">
                                                <Icon as={FiCheckSquare} color="var(--gemboards-font-black)" boxSize="16px" />
                                            </GemBoardsTooltip>
                                        ) : null}

                                        <Text fontSize="12px" fontWeight="500" lineHeight="16px">{column?.total_cards_count > 0 && column?.total_cards_count}</Text>
                                    </Flex>

                                    <Flex gap="4px" alignItems="center">
                                        <GemBoardsTooltip content={__("Collapse column", 'gemboards')} position="left">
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
                                        </GemBoardsTooltip>

                                        <ZBMenu
                                            btnStyles={{ bg: "transparent" }}
                                            items={currentBoard?.board_type === "scrum" && !isCompletedColumn ? [
                                                {
                                                    label: __("Mark as complete", "gemboards"),
                                                    value: "mark_complete",
                                                    icon: FiCheckSquare,
                                                    onClick: () => {
                                                        dispatch(updateBoard({
                                                            id: currentBoard?.id,
                                                            board_title: currentBoard?.board_title ?? currentBoard?.title ?? '',
                                                            completed_column_id: column?.id,
                                                        }))
                                                        dispatch(showNotification({
                                                            message: __(`${column?.title} is marked as complete`, 'gemboards'),
                                                            isShow: true,
                                                            type: 'success'
                                                        }));
                                                    },
                                                },
                                                {
                                                    label: __("Delete", "gemboards"),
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
                                                    label: __("Delete", "gemboards"),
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
                                                <GoPlus /> {tabView === "List" && __("Add Task", "gemboards")}
                                            </Button>
                                        )}
                                    </Flex>
                                </>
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
                                    width="fit-content"
                                    padding="4px 8px"
                                    marginTop="0px"
                                    onClick={() => setOpenTaskInput(true)}
                                >
                                    <GoPlus /> {__("Add Task", "gemboards")}
                                </Button>
                            ) : (
                                // This acts as a droppable area for empty columns
                                <Box
                                    id={`dropzone-${column.id}`}
                                    data-type="card-container"
                                    data-column-id={column.id}
                                    height="60px"
                                    minH="60px"
                                    border="2px dashed var(--gemboards-border-color)"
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
                                width="fit-content"
                                padding="4px 8px"
                                marginTop="0px"
                                onClick={() => setOpenTaskInput(true)}
                                bg="#fff"
                            >
                                <GoPlus /> {__("Add Task", "gemboards")}
                            </Button>
                        )}
                    </Flex>
                </>
            )}
        </Flex>
    );
};

export default SortableColumnGrid;
