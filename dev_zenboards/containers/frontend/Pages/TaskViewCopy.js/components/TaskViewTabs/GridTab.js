import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Icon, Input, Text } from '@chakra-ui/react';
import { closestCenter, DndContext, DragOverlay, rectIntersection } from '@dnd-kit/core';
import { horizontalListSortingStrategy, SortableContext } from '@dnd-kit/sortable';
import { GoPlus } from 'react-icons/go';
import SortableColumn from '../SortableColumn/SortableColumn';
import { generateSlug } from '@ZBUtils/helper';
import { useFormikContext } from 'formik';
import SortableCardPlacholder from '../SortableCardPlacholder';

const GridTab = ({
    handleDragStart,
    sensors,
    handleDragEnd,
    setActiveColumn,
    activeColumn,
    setActiveCard,
    activeCard,
    columns,
    openCardId,
    setOpenCardId,
    setOpenColumnInput,
    openColumnInput,
    setCurrentColumnId,
    setColumns
}) => {
    // const { setFieldValue, handleSubmit } = useFormikContext();
    
    return (
        <Box overflowX="auto">
            <Flex
                padding="16px 12px 16px 16px" 
                gap="8px"
                alignItems="flex-start"
                w="fit-content"
                height={"calc(100vh - 174px)"}
            >
                <DndContext
                    sensors={sensors}
                    onDragStart={handleDragStart}
                    collisionDetection={(args) => {
                        // If dragging a column, restrict collisions to other columns only
                        const activeType = args?.active?.data?.current?.type;
                        if (activeType === 'column') {
                        const columnDroppables = args?.droppableContainers?.filter(
                            (entry) => entry?.data?.current?.type === 'column'
                        );
                            return closestCenter({
                                ...args,
                                droppableContainers: columnDroppables,
                            });
                        }

                        // Otherwise, use normal detection (cards)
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
                    <DragOverlay dropAnimation={{ duration: 200, easing: 'ease' }}>
                        {(activeCard || activeColumn) && <SortableCardPlacholder card={activeCard} column={activeColumn} isOverlay />}
                    </DragOverlay>
                    <SortableContext
                        items={columns?.map(col => `column-${col?.id}`)}
                        strategy={horizontalListSortingStrategy}
                    >
                        {columns?.length > 0 && columns?.map((column, index) => (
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
                            <Text fontSize="14px" whiteSpace="nowrap" fontWeight="600" color="var(--zenboards-text-color)">
                                {__('Add Another List', 'zenboards')}
                            </Text>
                        </Flex>
                    )}

                    {openColumnInput && (
                        <Box bg="#F6F7F8" p="3" borderRadius="md" w="100%">
                            <Input
                                placeholder="Enter list Name"
                                name="card_title"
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
                                    if (e.key === 'Enter') {
                                        // handleSubmit();
                                    }
                                }}
                            />

                            <Flex gap="2" align="center">
                                <Button variant="solid" size="xs" bg="var(--zenboards-primary-color)" color="#FFF" 
                                    // onClick={handleSubmit}
                                >
                                    {__('Add List', 'zenboards')}
                                </Button>
                                <Button
                                    variant="solid"
                                    size="xs"
                                    bg="var(--zenboards-text-color)"
                                    color="#FFF"
                                    aria-label="Close"
                                    onClick={(e) => { e.stopPropagation(); setOpenColumnInput(false); }}
                                >
                                    {__('Cancel', 'zenboards')}
                                </Button>
                            </Flex>
                        </Box>
                    )}
                </Flex>
            </Flex>
        </Box>
    );
};

export default GridTab;
