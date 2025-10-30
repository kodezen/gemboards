import React from "react";
import { __ } from "@wordpress/i18n";
import { Box, Button, Flex, Icon, Input, Text } from "@chakra-ui/react";
import {
    closestCenter,
    rectIntersection,
    DndContext,
} from "@dnd-kit/core";
import {
    SortableContext,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { GoPlus } from "react-icons/go";
import SortableColumn from "../SortableColumn/SortableColumn";
import ItemBackground from "@ZBComponents/ItemBackground/ItemBackground";

/**
 * ListTab Component
 * Handles vertical column sorting and nested card sorting within columns.
 */
const ListTab = ({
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
}) => {
    return (
        <Box overflowY="auto">
            <Flex
                direction="column"
                padding="16px 12px 16px 16px"
                gap="16px"
                alignItems="flex-start"
                height="calc(100vh - 196px)"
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
                        <Box bg="#F6F7F8" p="3" borderRadius="md" w="100%">
                            <Flex gap="2" alignItems="flex-start" mb="2">
                                <ItemBackground
                                    onColorChange={(color) => setFieldValue("column_color", color)}
                                    onIconChange={(icon) => setFieldValue("column_icon", icon)}
                                />

                                <Input
                                    placeholder="Enter list Name"
                                    name="column_title"
                                    bg="#FFF"
                                    isRequired
                                    mb="2"
                                    color="black"
                                    borderColor="gray.600"
                                    _placeholder={{ color: "gray.400" }}
                                    _focus={{ borderColor: "blue.400" }}
                                    onChange={(e) => {
                                        // setFieldValue('column_title', e.target.value);
                                        // setFieldValue('column_slug', generateSlug(e.target.value));
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            // handleSubmit();
                                        }
                                    }}
                                />
                            </Flex>

                            <Flex gap="2" align="center">
                                <Button
                                    variant="solid"
                                    size="xs"
                                    bg="var(--zenboards-primary-color)"
                                    color="#FFF"
                                // onClick={handleSubmit}
                                >
                                    {__("Add List", "zenboards")}
                                </Button>
                                <Button
                                    variant="solid"
                                    size="xs"
                                    bg="var(--zenboards-text-color)"
                                    color="#FFF"
                                    aria-label="Close"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setOpenColumnInput(false);
                                    }}
                                >
                                    {__("Cancel", "zenboards")}
                                </Button>
                            </Flex>
                        </Box>
                    )}
                </Flex>
            </Flex>
        </Box>
    );
};

export default ListTab;
