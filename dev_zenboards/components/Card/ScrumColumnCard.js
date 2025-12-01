import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Table, Box } from '@chakra-ui/react';
import { useDispatch } from 'react-redux';
import ColumnCardTitle from './Components/ColumnCardTitle';
import ColumnCardPriority from './Components/ColumnCardPriority';
import ColumnCardAddMember from './Components/ColumnCardAddMember';
import ColumnCardDate from './Components/ColumnCardDate';
import Select from 'react-select';
import { CustomOption, CustomSingleValue, PriorityPlaceholder } from '@ZBComponents/ZenSelect';
import { moveCard } from '@ZBRedux/slices/BoardSlice/cards/cards';

import "./styles.scss";

const ScrumColumnCard = ({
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
    tabView,
    currentBoard
}) => {
    const dispatch = useDispatch();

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
                            >
                                <Table.Cell htmlWidth="52%" cursor="pointer" padding="8px 12px">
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

                                <Table.Cell htmlWidth="12%" padding="4px 12px">
                                    <ColumnCardAddMember
                                        hasAssignees={hasAssignees}
                                        disableAssigneeEdit={disableAssigneeEdit}
                                        handleRemoveMember={handleRemoveMember}
                                        cardData={cardData}
                                        btnStyles={{ bg: "var(--zenboards-secondary-color)", color: "var(--zenboards-font-black)", minWidth: "auto", width: "auto", borderRadius: "full" }}
                                    />
                                </Table.Cell>

                                <Table.Cell htmlWidth="12%" padding="8px 12px">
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

                                <Table.Cell htmlWidth="12%" padding="8px 12px">
                                    <ColumnCardPriority
                                        priorityOptions={priorityOptions}
                                        priorityValue={priorityValue}
                                        isListTab={isListTab}
                                    />
                                </Table.Cell>

                                <Table.Cell htmlWidth="12%" padding="4px 12px">
                                    <Select
                                        options={(() => {
                                            if (tabView === "Backlog") {
                                                if (cardData.sprint_id) {
                                                    return [
                                                        { value: "backlog", label: "Backlog" },
                                                        ...(currentBoard?.sprints || []).map((sp) => ({
                                                            value: sp.id,
                                                            label: sp.title
                                                        }))
                                                    ];
                                                }
                                                return [
                                                    { value: "backlog", label: "Backlog" },
                                                    ...(currentBoard?.sprints || []).map((sp) => ({
                                                        value: sp.id,
                                                        label: sp.title
                                                    }))
                                                ];
                                            }

                                            return (currentBoard?.columns || []).map((col) => ({
                                                value: col.id,
                                                label: col.title,
                                            }));
                                        })()}

                                        defaultValue={(() => {
                                            if (tabView === "Backlog") {
                                                if (cardData.sprint_id) {
                                                    const sprint = currentBoard?.sprints?.find(
                                                        (sp) => Number(sp.id) === Number(cardData.sprint_id)
                                                    );
                                                    return {
                                                        value: sprint?.id,
                                                        label: sprint?.title
                                                    };
                                                }
                                                return { value: "backlog", label: "Backlog" };
                                            }

                                            const col = currentBoard?.columns?.find(
                                                (c) => Number(c.id) === Number(cardData.column_id)
                                            );
                                            return {
                                                value: col?.id,
                                                label: col?.title
                                            };
                                        })()}

                                        placeholder={
                                            tabView === "Backlog"
                                                ? cardData.sprint_id
                                                    ? currentBoard?.sprints?.find((s) => Number(s.id) === Number(cardData.sprint_id))?.title
                                                    : "Backlog"
                                                : currentBoard?.columns?.find((c) => Number(c.id) === Number(cardData.column_id))?.title
                                        }

                                        classNamePrefix="zenboards-select"
                                        className="zenboards-select zenboards-select--task-column-priority"
                                        components={{
                                            Option: CustomOption,
                                            SingleValue: CustomSingleValue,
                                            Placeholder: PriorityPlaceholder
                                        }}

                                        onChange={(option) => {
                                            dispatch(
                                                moveCard({
                                                    card_id: cardData.id,
                                                    board_id: Number(cardData.board_id),
                                                    ...(tabView === "Backlog"
                                                        ? { sprint_id: option.value }
                                                        : { column_id: option.value })
                                                })
                                            );
                                        }}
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
                                cardData={cardData}
                                btnStyles={{ mt: !hasAssignees ? "-16px" : "-12px", padding: !hasAssignees && !isListTab ? "4px" : "0px", border: !hasAssignees ? "1px solid var(--zenboards-border-color)" : "none" }}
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

export default ScrumColumnCard;
