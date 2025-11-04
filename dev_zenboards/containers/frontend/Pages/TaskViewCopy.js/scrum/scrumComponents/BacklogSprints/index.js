import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Icon, Text } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getAllSprints } from '@ZBRedux/slices/BoardSlice/sprints/sprints';
import { closestCenter, DndContext, DragOverlay, rectIntersection } from '@dnd-kit/core';
import SortableListPlaceholder from '../../../components/SortableListPlaceholder';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import SortableColumn from '../../../components/SortableColumn/SortableColumn';
import { GoPlus } from 'react-icons/go';
import AddColumnListForm from '../../../components/AddColumnListForm';

export default function BacklogSprints(props) {
    const {
        handleSprintDragEnd,
        handleSprintDragStart,
        sprintSensors,
        setActiveColumn,
        setActiveCard,
        sprintOpenCardId,
        setSprintOpenCardId,
        activeCard,
        activeColumn,
        setOpenColumnInput,
        openColumnInput,
        setCurrentColumnId,
        setColumns,
        matchedBoard,
        columns = []
    } = props;

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getAllSprints({ board_id: matchedBoard?.id, project_id: matchedBoard?.project_id }));
    }, [])

    return (
        <Flex width="100%" alignItems="flex-start" gap="4px" direction="column">
            {/* <Box overflowY="auto">
            <Flex
                direction="column"
                padding="16px 12px 16px 16px"
                gap="16px"
                alignItems="flex-start"
                height="calc(100vh - 94px)"
            > */}
            <DndContext
                sensors={sprintSensors}
                onDragStart={handleSprintDragStart}
                /** 
                 * Custom collision detection:
                 * - Columns collide only with columns.
                 * - Cards collide with cards or column containers.
                 */
                collisionDetection={(args) => {
                    const activeType = args?.active?.data?.current?.type;

                    // Dragging a column → detect only other columns
                    if (activeType === "column") {
                        const columnTargets = args.droppableContainers.filter(
                            (entry) => entry?.data?.current?.type === "column"
                        );
                        return closestCenter({
                            ...args,
                            droppableContainers: columnTargets,
                        });
                    }

                    // Dragging a card → detect cards and columns (for cross-column moves)
                    if (activeType === "card") {
                        const validTargets = args.droppableContainers.filter(
                            (entry) =>
                                entry?.data?.current?.type === "card" ||
                                entry?.data?.current?.type === "column"
                        );
                        return closestCenter({
                            ...args,
                            droppableContainers: validTargets,
                        });
                    }

                    // Default fallback
                    return rectIntersection(args);
                }}
                onDragEnd={(event) => {
                    handleSprintDragEnd(event);
                    setActiveColumn(null);
                }}
                onDragCancel={() => {
                    setActiveCard(null);
                    setActiveColumn(null);
                }}
            >
                <DragOverlay dropAnimation={{ duration: 200, easing: "ease" }}>
                    {(activeCard || activeColumn) && (
                        <SortableListPlaceholder
                            card={activeCard}
                            column={activeColumn}
                            isOverlay
                        />
                    )}
                </DragOverlay>

                {/* =============== Columns Sortable Context =============== */}
                <SortableContext
                    items={columns.map((col) => `column-${col.id}`)}
                    strategy={verticalListSortingStrategy}
                >
                    {columns.length > 0 &&
                        columns.map((column, index) => (
                            <SortableColumn
                                key={column?.id}
                                index={index}
                                column={column}
                                columns={columns}
                                setColumns={setColumns}
                                setCurrentColumnId={setCurrentColumnId}
                                openCardId={sprintOpenCardId}
                                setOpenCardId={setSprintOpenCardId}
                            />
                        ))}
                </SortableContext>
            </DndContext>
            {/* =============== Add Column Input Section =============== */}

            <Flex
                cursor="pointer"
                gap="8px"
                flexDirection="column"
                alignItems="flex-start"
                justifyContent="center"
                borderRadius="4px"
                p="2px"
                width="100%"
                onClick={() => setOpenColumnInput(true)}
            >
                {!openColumnInput && (
                    <Flex
                        cursor="pointer"
                        alignItems="center"
                        gap="2px"
                        border="1px dashed var(--zenboards-border-color)"
                        borderRadius="4px"
                        p="10px 14px"
                        width="fit-content"
                    >
                        <Icon as={GoPlus} size="sm" />
                        <Text
                            fontSize="14px"
                            whiteSpace="nowrap"
                            fontWeight="600"
                            color="var(--zenboards-text-color)"
                        >
                            {__("Add Another List", "zenboards")}
                        </Text>
                    </Flex>
                )}

                {openColumnInput && (
                    <AddColumnListForm
                        columns={columns}
                        setOpenColumnInput={setOpenColumnInput}
                    />
                )}
            </Flex>
        </Flex>
        // </Box>
        // </Flex>
    );
};
