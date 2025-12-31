import React, { useState } from "react";
import { Box, Button, Flex, Icon, IconButton, Input, InputGroup, Table, Text } from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import { SortableContext, verticalListSortingStrategy, } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import SortableCard from "@GemBoardsComponents/Card/SortableCard";
import ZBMenu from "@GemBoardsComponents/Chakra/GemBoardMenu";
import { adjustOpacity } from "../../helper";
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";
import { GoPlus } from "react-icons/go";
import ListRow from "../SingleTaskItems/ListRow";
import { FaRegTrashAlt } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { AiOutlineEnter } from "react-icons/ai";
import { commonInput } from "../../../../../../../assets/scss/chakra";
import { useDispatch } from "react-redux";
import { updateColumn } from "@GemBoardsRedux/slices/BoardSlice/columns/columns";

const SortableColumnList = ({ toggleOn, setToggleOn, setNodeRef, column, listeners, attributes, handleDeleteColumn, baseBg, openTaskInput, columnIndex, openCardId, setOpenCardId, transform, transition, isDragging, tabView, handleCardReorder, setOpenTaskInput, formatDate, newTask, setNewTask, setCurrentColumnId, getListColumnToggleKey }) => {
    const dispatch = useDispatch();
    const [isEditingTitle, setIsEditingTitle] = useState({
        isEditing: false,
        title: null
    });
    
    return (
        <div
            key={`column_${column.id}`}
            ref={setNodeRef}
            style={{
                transform: CSS.Transform.toString(transform),
                transition,
                opacity: isDragging ? 0.5 : 1,
            }}
            className="gemboards-column-list"
        >
            <Flex
                {...listeners}
                alignItems="flex-start"
                gap="4px"
            >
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
                    p={1}
                    _hover={{ bg: "var(--gemboards-secondary-color)" }}
                    bg="#fff"
                    size="xs"
                    mt="3px"
                >
                    {toggleOn ? <RiArrowUpSLine /> : <RiArrowDownSLine />}
                </Button>

                <Flex
                    direction="column"
                    gap="0px"
                    width="100%"
                    borderRadius="6px"
                    p="0px"
                    mb="0px"
                    {...listeners}
                >
                    <Box bg="#fff" borderRadius="4px">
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
                                    width="60%"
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

                                        <Text fontSize="12px" fontWeight="500" lineHeight="16px">{column?.total_cards_count > 0 && column?.total_cards_count}</Text>
                                    </Flex>

                                    <Box display="flex" gap="4px" alignItems="center">
                                        <ZBMenu
                                            btnStyles={{ bg: "transparent" }}
                                            items={[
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
                                    </Box>
                                </>
                            )}
                        </Box>
                    </Box>

                    {toggleOn && (
                        <>
                            {column?.cards?.length > 0 && (
                                <Table.Root size="xs" margin={0} mt="6px" >
                                    <Table.Header>
                                        <Table.Row bg="var(--gemboards-secondary-color)" borderBottom="1px solid var(--gemboards-border-color)">
                                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)" p="8px 12px" htmlWidth="55%">{__("Task Name", "gemboards")}</Table.ColumnHeader>
                                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)" p="8px 12px" htmlWidth="15%">{__("Assignees", "gemboards")}</Table.ColumnHeader>
                                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)" p="8px 12px" htmlWidth="15%">{__("Date", "gemboards")}</Table.ColumnHeader>
                                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)" p="8px 12px" htmlWidth="15%">{__("Priority", "gemboards")}</Table.ColumnHeader>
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
                                ) : !openTaskInput && column?.cards?.length === 0 ? (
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
                            bg="#fff"
                            size="sm"
                        >
                            <GoPlus /> {__("Add Task", "gemboards")}
                        </Button>
                    )}
                </Flex>
            </Flex>
        </div>
    );
};

export default SortableColumnList;
