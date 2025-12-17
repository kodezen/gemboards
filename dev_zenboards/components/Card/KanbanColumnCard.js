import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Table, Box } from '@chakra-ui/react';
import ColumnCardTitle from './Components/ColumnCardTitle';
import ColumnCardPriority from './Components/ColumnCardPriority';
import ColumnCardAddMember from './Components/ColumnCardAddMember';
import ColumnCardDate from './Components/ColumnCardDate';

import "./styles.scss";
import { useSelector } from 'react-redux';

const KanbanColumnCard = ({
    cardData,
    taskId,
    cardIndex,
    columnIndex,
    setOpenCardId,
    disableAssigneeEdit = false,
    listeners,
    priorityOptions,
    columnTile,
    columnMenu,
    dueDate,
    priorityValue,
    hasAssignees,
    isOpenAddDate,
    isRowHovered,
    isMenuOpen,
    setIsRowHovered,
    isEditingTitle,
    boardId,
    titleDraft,
    handleDone,
    setIsEditingTitle,
    isListTab,
    handleRemoveMember,
    formCard,
    setOpenAddDate,
}) => {
    const boards = useSelector(state => state.boards.data);
    return (
        <>
            {isListTab ? (
                <>
                    <Table.Root size="sm" margin={0}>
                        <Table.Body>
                            <Table.Row
                                {...listeners}
                                onMouseEnter={() => setIsRowHovered(true)}
                                onMouseLeave={() => setIsRowHovered(false)}
                                style={{
                                    backgroundColor: isMenuOpen || isRowHovered ? 'var(--zenboards-secondary-color)' : undefined,
                                    transition: "background-color 0.2s ease-in-out"
                                }}
                                className='zenboards-kanban-single-card-in-list'
                            >
                                <Table.Cell htmlWidth="55%" cursor="pointer" padding="8px 12px">
                                    <ColumnCardTitle
                                        isEditingTitle={isEditingTitle}
                                        boardId={boardId}
                                        taskId={taskId}
                                        titleDraft={titleDraft}
                                        handleDone={handleDone}
                                        isMenuOpen={isMenuOpen}
                                        isRowHovered={isRowHovered}
                                        columnMenu={columnMenu}
                                        columnTile={columnTile}
                                        setIsEditingTitle={setIsEditingTitle}
                                        isListTab={isListTab}
                                        setOpenCardId={setOpenCardId}
                                    />
                                </Table.Cell>

                                <Table.Cell htmlWidth="15%" padding="4px 12px">
                                    <ColumnCardAddMember
                                        hasAssignees={hasAssignees}
                                        disableAssigneeEdit={disableAssigneeEdit}
                                        handleRemoveMember={handleRemoveMember}
                                        cardData={cardData}
                                        projectID={boards?.length && boards.find(item => Number(item.id) === Number(boardId))?.project_id}
                                        boardType={boards?.length && boards.find(item => Number(item.id) === Number(boardId))?.board_type}
                                        btnStyles={{ color: "var(--zenboards-font-black)", minWidth: "auto", width: "auto", borderRadius: "full" }}
                                    />
                                </Table.Cell>

                                <Table.Cell htmlWidth="15%" padding="8px 12px">
                                    <ColumnCardDate
                                        dueDate={dueDate}
                                        setOpenAddDate={setOpenAddDate}
                                        isOpenAddDate={isOpenAddDate}
                                        columnIndex={columnIndex}
                                        cardIndex={cardIndex}
                                        formCard={formCard}
                                        isListTab={isListTab}
                                    />
                                </Table.Cell>

                                <Table.Cell htmlWidth="15%" padding="8px 12px">
                                    <ColumnCardPriority
                                        priorityOptions={priorityOptions}
                                        priorityValue={priorityValue}
                                        isListTab={isListTab}
                                    />
                                </Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Root>
                </>
            ) : (
                <Flex
                    cursor="pointer"
                    direction="column"
                    gap="6px"
                    bg="#ffffff"
                    border="1px solid var(--zenboards-border-color)"
                    borderRadius="4px"
                    boxShadow="var(--zenboards-box-shadow)"
                    onMouseEnter={() => setIsRowHovered(true)}
                    onMouseLeave={() => setIsRowHovered(false)}
                    {...listeners}
                    className='zenboards-kanban-single-card-in-grid'
                >
                    <ColumnCardTitle
                        isEditingTitle={isEditingTitle}
                        boardId={boardId}
                        taskId={taskId}
                        titleDraft={titleDraft}
                        handleDone={handleDone}
                        isMenuOpen={isMenuOpen}
                        isRowHovered={isRowHovered}
                        columnMenu={columnMenu}
                        columnTile={columnTile}
                        setIsEditingTitle={setIsEditingTitle}
                        isListTab={isListTab}
                        setOpenCardId={setOpenCardId}
                    />

                    <Box borderTop="1px solid var(--zenboards-border-color)">
                        <Flex alignItems="center" flexWrap="wrap" gap={2} padding="6px 12px">
                            <ColumnCardAddMember
                                isListTab={isListTab}
                                hasAssignees={hasAssignees}
                                disableAssigneeEdit={disableAssigneeEdit}
                                handleRemoveMember={handleRemoveMember}
                                projectID={boards?.length && boards?.find(item => Number(item.id) === Number(boardId))?.project_id}
                                boardType={boards?.length && boards?.find(item => Number(item.id) === Number(boardId))?.board_type}
                                cardData={cardData}
                                btnStyles={{ mt: !hasAssignees ? "-4px" : "-2px", padding: !hasAssignees && !isListTab ? "4px" : "0px", border: !hasAssignees ? "1px solid var(--zenboards-border-color)" : "none" }}
                                height="20px"
                            />

                            <ColumnCardDate
                                dueDate={dueDate}
                                setOpenAddDate={setOpenAddDate}
                                isOpenAddDate={isOpenAddDate}
                                columnIndex={columnIndex}
                                cardIndex={cardIndex}
                                formCard={formCard}
                                isListTab={isListTab}
                                btnStyles={{ padding: "4px", border: "1px solid var(--zenboards-border-color)" }}
                            />

                            <ColumnCardPriority
                                priorityOptions={priorityOptions}
                                priorityValue={priorityValue}
                                isListTab={isListTab}
                                btnStyles={{ padding: "4px", border: "1px solid var(--zenboards-border-color)" }}
                            />
                        </Flex>
                    </Box >
                </Flex >
            )}
        </>
    );
};

export default KanbanColumnCard;
