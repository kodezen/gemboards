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
    SortableContext,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { GoPlus } from "react-icons/go";
import SortableColumn from "../SortableColumn/SortableColumn";
import AddColumnListForm from "../AddColumnListForm";
import SortableListPlaceholder from "../SortableListPlaceholder";
import ListTabSkeleton from "@GemBoardsComponents/Skeletons/ListTabSkeleton";
import SeeMore from "../../SeeMore";

/**
 * ListTab Component
 * Handles vertical column sorting and nested card sorting within columns.
 */
const ListTab = ({
    activeCard,
    activeColumn,
    handleDragStart,
    sensors,
    handleDragEnd,
    setActiveColumn,
    setActiveCard,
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
            {(staticloader || isLoading) ? (
                <ListTabSkeleton />
            ) : (
                <Box height="calc(100vh - 154px)" overflowY="auto" onScroll={handleScroll}>
                    <Flex
                        direction="column"
                        padding="16px 12px 16px 16px"
                        gap="16px"
                        alignItems="flex-start"
                        className="gemboards-tab-list"
                    >
                        <DndContext
                            sensors={sensors}
                            onDragStart={handleDragStart}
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
                                handleDragEnd(event);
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
                                            openCardId={openCardId}
                                            setOpenCardId={setOpenCardId}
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
                            onClick={() => setOpenColumnInput(true)}
                            bg="#fff"
                            marginBottom="24px"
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

export default ListTab;
