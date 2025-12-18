import React, { useState } from "react";
import { Box, Button, Editable, Flex, Icon, IconButton, Table, Text } from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import {
    SortableContext,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import SortableCard from "@ZBComponents/Card/SortableCard";
import ZBMenu from "@ZBComponents/Chakra/ZBMenu";
import { adjustOpacity } from "../../helper";
import { LuCheck, LuX, } from "react-icons/lu";
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";
import { GoPlus } from "react-icons/go";
import ListRow from "../SingleTaskItems/ListRow";
import { RxDragHandleDots2 } from "react-icons/rx";
import { FaRegTrashAlt } from "react-icons/fa";

const SortableColumnList = ({ toggleOn, setToggleOn, setNodeRef, column, listeners, attributes, handleDeleteColumn, baseBg, openTaskInput, columnIndex, openCardId, setOpenCardId, transform, transition, isDragging, tabView, handleCardReorder, setOpenTaskInput, formatDate, newTask, setNewTask, setCurrentColumnId, getListColumnToggleKey }) => {
    const [isEditingTitle, setIsEditingTitle] = useState(false);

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
            className="zenboards-column"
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
                        localStorage.setItem(getListColumnToggleKey(column.id), newValue);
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
                p="0px"
                direction="column"
                gap="0px"
                width="100%"
                mb="0px"
                bg="transparent"
                {...listeners}
            >
                <Box
                    {...attributes}
                    display="flex"
                    alignItems="center"
                    cursor="grab"
                    padding="4px"
                    borderRadius="4px"
                    height="32px"
                    bg={adjustOpacity(baseBg, 0.2)}
                >
                    <Flex align="center">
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
                            <Text fontSize="12px" fontWeight="500" lineHeight="16px">{column?.cards?.length > 0 && column?.cards?.length}</Text>
                        )}
                    </Flex>

                    {!isEditingTitle && (
                        <Box display="flex" gap="4px" alignItems="center">
                            <ZBMenu
                                btnStyles={{ bg: "transparent" }}
                                items={[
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
                                    <GoPlus /> {tabView === "List" && __("Add Task", "zenboards")}
                                </Button>
                            )}
                        </Box>
                    )}
                </Box>

                {toggleOn && (
                    <>
                        {column?.cards?.length > 0 && (
                            <Table.Root size="xs" margin={0} mt="6px" >
                                <Table.Header>
                                    <Table.Row bg="var(--zenboards-secondary-color)" borderBottom="1px solid var(--zenboards-border-color)">
                                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-color)" p="8px 12px" htmlWidth="55%">{__("Task Name", "zenboards")}</Table.ColumnHeader>
                                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-color)" p="8px 12px" htmlWidth="15%">{__("Assignees", "zenboards")}</Table.ColumnHeader>
                                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-color)" p="8px 12px" htmlWidth="15%">{__("Date", "zenboards")}</Table.ColumnHeader>
                                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-color)" p="8px 12px" htmlWidth="15%">{__("Priority", "zenboards")}</Table.ColumnHeader>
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
                                    marginTop="8px"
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
                    </>
                )}

                {openTaskInput && (
                    <ListRow
                        formatDate={formatDate}
                        newTask={newTask}
                        setNewTask={setNewTask}
                        setCurrentColumnId={setCurrentColumnId}
                        column={column}
                        setOpenTaskInput={setOpenTaskInput}
                    />
                )}

                {!openTaskInput && toggleOn && column?.cards?.length !== 0 && (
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

export default SortableColumnList;
