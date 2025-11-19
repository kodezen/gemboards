import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex,} from '@chakra-ui/react';
import { useDispatch } from 'react-redux';
import { closestCenter, DndContext, DragOverlay, rectIntersection } from '@dnd-kit/core';
import SortableListPlaceholder from '../../../components/SortableListPlaceholder';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import SprintSortableColumn from '../../../components/SortableColumn/SprintSortableColumn';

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
        columns = [],
        setOpenSprintModal
    } = props;

    return (
        <Flex width="100%" alignItems="flex-start" gap="4px" direction="column">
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
                            <SprintSortableColumn
                                key={column?.id}
                                index={index}
                                column={column}
                                columns={columns}
                                setColumns={setColumns}
                                setCurrentColumnId={setCurrentColumnId}
                                openCardId={sprintOpenCardId}
                                setOpenCardId={setSprintOpenCardId}
                                setOpenSprintModal={setOpenSprintModal}
                            />
                        ))}
                </SortableContext>
            </DndContext>
            {/* =============== Add Column Input Section =============== */}

        </Flex>
    );
};
