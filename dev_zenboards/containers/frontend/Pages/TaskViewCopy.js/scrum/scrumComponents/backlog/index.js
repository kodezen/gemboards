import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Text } from '@chakra-ui/react';
import { useState } from 'react';
import { GoPlus } from 'react-icons/go';
import ListRow from '../../../components/SingleTaskItems/ListRow';

const BacklogCard = () => {
    const [openTaskInput, setOpenTaskInput] = useState(false);
    const [showCards, setShowCards] = useState(true);
    const [newTask, setNewTask] = useState({
        title: "",
        assignees: [],
        priority: "",
        dueDate: null,
    });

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

    return (
        <Flex width="100%" alignItems="flex-start" gap="4px" >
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

                {/* Cards area */}
                {/* {showCards && (
                    <>
                        {isListTab && (column?.cards?.length ?? 0) > 0 && (
                            <ZBTable data={tableHeaderData} margin="0 !important" isBodyHide />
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
                )} */}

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
    );
};

export default BacklogCard;