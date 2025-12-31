import React, { useEffect, useState } from "react";
import { __ } from "@wordpress/i18n";
import { Box, Button, Flex, Icon, } from "@chakra-ui/react";
import {
    closestCenter,
    rectIntersection,
    DndContext,
    DragOverlay,
} from "@dnd-kit/core";
import {
    horizontalListSortingStrategy,
    SortableContext,
} from "@dnd-kit/sortable";
import { GoPlus } from "react-icons/go";
import SortableColumn from "../SortableColumn/SortableColumn";
import SortableGridPlaceholder from "../SortableGridPlaceholder";
import AddColumnListForm from "../AddColumnListForm";
import GridTabSkeleton from "@GemBoardsComponents/Skeletons/GridTabSkeleton";
import SeeMore from "../../SeeMore";

/**
 * GridTab Component
 * Handles horizontal column sorting and nested card movement.
 */
const GridTab = ({
    handleDragStart,
    sensors,
    handleDragEnd,
    setActiveColumn,
    activeColumn,
    setActiveCard,
    activeCard,
    columns = [],
    openCardId,
    setOpenCardId,
    setOpenColumnInput,
    openColumnInput,
    setCurrentColumnId,
    setColumns,
    isLoading,
    hasMore,
    handleScroll,
}) => {
    const [staticloader, setStaticLoader] = useState(true)
    useEffect(() => {
        setTimeout(() => {
            setStaticLoader(false)
        }, 500);
    }, [])
    
    return (
        <>
            {(staticloader || ( isLoading && !columns?.length)) ? (
                <GridTabSkeleton />
            ) : (
                <Box height="calc(100vh - 154px)" overflowY="auto" onScroll={handleScroll}>
                    <Flex
                        padding="16px 12px 16px 16px"
                        gap="16px"
                        alignItems="flex-start"
                        w="fit-content"
                        className="gemboards-tab-grid"
                    >
                        <DndContext
                            sensors={sensors}
                            onDragStart={handleDragStart}
                            /** 
                             * Collision logic:
                             * - Column drag: detect only columns.
                             * - Card drag: detect cards and column containers (for dropping into).
                             */
                            collisionDetection={(args) => {
                                const activeType = args?.active?.data?.current?.type;

                                //Dragging a column → only collide with other columns
                                if (activeType === "column") {
                                    const columnTargets = args.droppableContainers.filter(
                                        (entry) => entry?.data?.current?.type === "column"
                                    );
                                    return closestCenter({
                                        ...args,
                                        droppableContainers: columnTargets,
                                    });
                                }

                                //Dragging a card → collide with both cards and columns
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
                                handleDragEnd(event);
                                setActiveColumn(null);
                            }}
                            onDragCancel={() => {
                                setActiveCard(null);
                                setActiveColumn(null);
                            }}
                        >
                            {/* =============== Drag Overlay (ghost preview) =============== */}
                            <DragOverlay dropAnimation={{ duration: 200, easing: "ease" }}>
                                {(activeCard || activeColumn) && (
                                    <SortableGridPlaceholder
                                        card={activeCard}
                                        column={activeColumn}
                                        isOverlay
                                    />
                                )}
                            </DragOverlay>

                            {/* =============== Columns Sortable Context =============== */}
                            <SortableContext
                                items={columns.map((col) => `column-${col.id}`)}
                                strategy={horizontalListSortingStrategy}
                            >
                                {columns.length > 0 &&
                                    columns.map((column, index) => (
                                        <SortableColumn
                                            key={column?.id}
                                            index={index}
                                            setCurrentColumnId={setCurrentColumnId}
                                            column={column}
                                            setColumns={setColumns}
                                            columns={columns}
                                            openCardId={openCardId}
                                            setOpenCardId={setOpenCardId}
                                        />
                                    ))}
                            </SortableContext>
                        </DndContext>

                        {/* =============== Add Column Section =============== */}
                        <Flex
                            cursor="pointer"
                            gap="8px"
                            flexDirection="column"
                            alignItems="flex-start"
                            justifyContent="center"
                            borderRadius="4px"
                            width="100%"
                            onClick={() => setOpenColumnInput(true)}
                            bg="#fff"
                        >
                            {!openColumnInput && (
                                <Button
                                    width="fit-content"
                                    alignItems="center"
                                    height="auto"
                                    gap="2px"
                                    p="4px 10px"
                                    border="1px dashed var(--gemboards-border-color)"
                                    borderRadius="4px"
                                    variant="4px"
                                    bg="#fff"
                                >
                                    <Icon as={GoPlus} size="sm" /> {__("Add stage", "gemboards")}
                                </Button>
                            )}

                            {openColumnInput && (
                                <AddColumnListForm
                                    columns={columns}
                                    setOpenColumnInput={setOpenColumnInput}
                                />
                            )}
                        </Flex>
                    </Flex>

                    <SeeMore isLoading={isLoading} columns={columns} hasMore={hasMore} />
                </Box>
            )}
        </>
    );
};

export default GridTab;
