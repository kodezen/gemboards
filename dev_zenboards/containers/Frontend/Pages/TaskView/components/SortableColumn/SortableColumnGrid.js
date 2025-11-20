import React, { useState } from "react";
import { Box, Button, Editable, Flex, Icon, IconButton, Table, Text } from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import {
    SortableContext,
    useSortable,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import SortableCard from "@ZBComponents/Card/SortableCard";
import ZBMenu from "@ZBComponents/Chakra/ZBMenu";
import { useDispatch, useSelector } from "react-redux";
import { deleteColumn } from "@ZBRedux/slices/BoardSlice/columns/columns";
import { adjustOpacity } from "../../helper";
import { LuArchive, LuCheck, LuX } from "react-icons/lu";
import { RiArrowDownSLine, RiArrowLeftSLine, RiArrowUpSLine } from "react-icons/ri";
import { GoPlus } from "react-icons/go";
import ZBTable from "@ZBComponents/Chakra/ZBTable";
import { setTaskPriority } from "@ZBRedux/slices/BoardSlice/TaskDetailsActions/TaskDetailsActions";
import { updateCard } from "@ZBRedux/slices/BoardSlice/cards/cards";
import { useParams } from "react-router-dom";
import ListRow from "../SingleTaskItems/ListRow";
import GridRow from "../SingleTaskItems/GridRow";
import { RxDragHandleDots2 } from "react-icons/rx";
import ZenBoardsTooltip from "@ZBComponents/ZenBoardsTooltip";


const SortableColumnGrid = ({ collapse, setCollapse, setNodeRef, column, listeners, attributes, handleDeleteColumn, baseBg, openTaskInput, columnIndex, columnId, openCardId, setOpenCardId, transform, transition, isDragging, tabView, handleCardReorder, setOpenTaskInput, formatDate, newTask, setNewTask, setCurrentColumnId, getGridColumnToggleKey }) => {
    return (
        <Flex
            width="100%"
            alignItems="flex-start"
            gap="0px"
            key={`column_${column.id}`}
            ref={setNodeRef}
            style={{
                transform: CSS.Transform.toString(transform),
                transition,
                opacity: isDragging ? 0.5 : 1,
                width: collapse ? '24px' : '100%',
            }}
        >
            {collapse ? (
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
                        bg={adjustOpacity(baseBg, 0.06)}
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
                    </Flex>
                </Flex>
            ) : (
                <>
                    <Flex
                        borderRadius="6px"
                        p="6px"
                        direction="column"
                        gap="8px"
                        width="264px"
                        mb="40px"
                        bg={adjustOpacity(baseBg, 0.06)}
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
                            bg={adjustOpacity(baseBg, 0.06)}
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
                                    />
                                    <Editable.Control>
                                        <Editable.SubmitTrigger asChild>
                                            <IconButton variant="outline" size="xs" height='auto' padding={1}>
                                                <LuCheck />
                                            </IconButton>
                                        </Editable.SubmitTrigger>
                                    </Editable.Control>
                                </Editable.Root>


                                <Text fontSize="12px" fontWeight="500" lineHeight="16px">{column?.cards?.length > 0 && column?.cards?.length}</Text>
                            </Flex>


                            <Box display="flex" gap="4px" alignItems="center">
                                <ZenBoardsTooltip
                                    content={
                                        <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--zenboards-font-black)" userSelect="none" whiteSpace="nowrap" cursor="pointer" _hover={{ color: "var(--zenboards-primary-color)" }}>
                                            {__("Collapse Column", "zenboards")}
                                        </Text>
                                    }
                                    delay={100}
                                    position="bottom"
                                >
                                    <Button
                                        onClick={() =>
                                            setCollapse((prev) => {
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
                                        padding={tabView !== "List" && 0}
                                        onClick={() => setOpenTaskInput(true)}
                                    >
                                        <GoPlus />
                                    </Button>
                                )}
                            </Box>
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
                                        formatDate={formatDate}
                                        newTask={newTask}
                                        setNewTask={setNewTask}
                                        setCurrentColumnId={setCurrentColumnId}
                                        column={column}
                                        setOpenTaskInput={setOpenTaskInput}
                                        openTaskInput={openTaskInput}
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