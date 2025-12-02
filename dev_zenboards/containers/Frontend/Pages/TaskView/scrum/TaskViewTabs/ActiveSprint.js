import React, { useEffect } from "react";
import { __ } from "@wordpress/i18n";
import { Box, Flex, Icon, Text } from "@chakra-ui/react";
import { closestCenter, DndContext, DragOverlay, rectIntersection } from "@dnd-kit/core";
import SortableCardPlaceholder from "../../components/SortableCardPlacholder";
import { horizontalListSortingStrategy, SortableContext } from "@dnd-kit/sortable";
import SortableColumn from "../../components/SortableColumn/SortableColumn";
import AddColumnListForm from "../../components/AddColumnListForm";
import { GoPlus } from "react-icons/go";
import GridTabSkeleton from "@ZBComponents/Skeletons/GridTabSkeleton";
import { is_pro } from "@ZBUtils/helper";
import UpgradeToProBox from "@ZBComponents/ZBProTags/UpgradeToProBox";
import { useDispatch, useSelector } from "react-redux";
import { upgradeProModal } from "@ZBRedux/slices/upgradeToProSlice/upgradeToProSlice";

/**
 * GridTab Component
 * Handles horizontal column sorting and nested card movement.
 */
const ActiveSprint = ({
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
}) => {
    const isUpgradeModalOpen = useSelector(state => state.upgradeToPro?.show_upgrade_modal || false);
    const dispatch = useDispatch();

    if (!is_pro) {
        useEffect(() => {
            dispatch(upgradeProModal(true));
        }, []);

        if (!isUpgradeModalOpen) {
            return <UpgradeToProBox height="calc(100vh - 170px)" />;
        }

        return null;
    }

    return (
        <>
            {isLoading ? (
                <GridTabSkeleton />
            ) : (
                <Box overflow="auto">
                    <Flex
                        padding="16px 12px 16px 16px"
                        gap="8px"
                        alignItems="flex-start"
                        w="fit-content"
                        height="calc(100vh - 186px)"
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
                                    <SortableCardPlaceholder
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
                            p="2px"
                            width="100%"
                            onClick={() => setOpenColumnInput(true)}
                        >
                            {!openColumnInput && (
                                <Flex
                                    width="fit-content"
                                    alignItems="center"
                                    gap="2px"
                                    p="6px 10px"
                                    border="1px dashed var(--zenboards-border-color)"
                                    borderRadius="4px"
                                    cursor="pointer"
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
                </Box>
            )}
        </>
    );
};

export default ActiveSprint;
