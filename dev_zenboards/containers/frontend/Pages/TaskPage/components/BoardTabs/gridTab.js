import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Text } from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import { DndContext, DragOverlay } from '@dnd-kit/core';
import { horizontalListSortingStrategy, SortableContext } from '@dnd-kit/sortable';
import SortableColumn from '../../SortableColumn';
import ColumnCard from '@ZComponents/Card/ColumnCard';
import { GoPlus } from 'react-icons/go';
import { generateSlug } from '@ZUtils/helper';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';

const GridTab = ({
    handleDragStart,
    sensors,
    handleDragEnd,
    setActiveColumn,
    setActiveCard,
    columns,
    openCardId,
    setOpenCardId,
    activeCard,
    activeColumn, 
    setOpenColumnInput,
    openColumnInput,
    setCurrentColumnId,
    setColumns
}) => {
    const dispatch = useDispatch();
    const { boardId: urlBoardId } = useParams();
    const { values, setFieldValue, handleSubmit } = useFormikContext();
    return (
        <Box
            px="2"
            padding="12px"
            display="flex"
            gap="12px"
            alignItems="flex-start"
            bg="#ffffff"
            minH="calc(100vh - 8vh)"
            overflowX="auto"
            w="fit-content"
        >
            <DndContext
                sensors={sensors}
                onDragStart={handleDragStart}
                onDragEnd={(event) => {
                    handleDragEnd(event);
                    setActiveColumn(null);
                }}
                onDragCancel={() => {
                    setActiveCard(null);
                    setActiveColumn(null);
                }}
            >
                <SortableContext
                    items={columns?.map(col => `column-${col.id}`)}
                    strategy={horizontalListSortingStrategy}
                >
                {columns?.map((column, index) => (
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

                <DragOverlay>
                    {activeCard ? (
                        <Box transform="rotate(3deg)" opacity={0.8}>
                            <ColumnCard
                                title={activeCard.title}
                                date_time={activeCard.date_time}
                                assignee={activeCard.assignee}
                                isDragging
                            />
                        </Box>
                    ) : null}
                    {activeColumn ? (
                        <Box
                            opacity={0.85}
                            transform="rotate(1deg)"
                            w="256px"
                            borderWidth="1px"
                            borderRadius="md"
                            p="12px"
                            bg="#fafafa"
                        >
                                <Text fontWeight="700" fontSize="14px" mb="8px">
                                    {activeColumn.title}
                                </Text>
                            <Box h="48px" borderWidth="1px" borderRadius="md" bg="white" />
                        </Box>
                    ) : null}
                </DragOverlay>
            </DndContext>

            <Box
                cursor="pointer"
                display="flex"
                gap="8px"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                borderRadius="4px"
                bg="#F6F7F8"
                border="1px solid"
                borderColor="gray.200"
                p="2px"
                minWidth="256px"
                onClick={() => setOpenColumnInput(true)}
            >
                {!openColumnInput ? (
                    <Box
                        cursor="pointer"
                        display="flex"
                        gap="8px"
                        alignItems="center"
                        justifyContent="center"
                        bg="#F6F7F8"
                        borderRadius="4px"
                        borderColor="gray.200"
                        p="2px"
                    >
                        <GoPlus />
                        <Text fontSize="14px" whiteSpace="nowrap" fontWeight="600" color="var(--zenboards-text-color)">
                            {__('Add Another List', 'zenboards')}
                        </Text>
                    </Box>
                ) : (
                    <Box bg="#F6F7F8" p="3" borderRadius="md" minWidth="256px">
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
                                setFieldValue('column_title', e.target.value);
                                setFieldValue('column_slug', generateSlug(e.target.value));
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                handleSubmit();
                                }
                            }}
                        />
                        <Flex gap="2" align="center">
                            <Button variant="solid" size="xs" bg="var(--zenboards-primary-color)" color="#FFF" onClick={handleSubmit}>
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
            </Box>
        </Box>
    );
};

export default GridTab;