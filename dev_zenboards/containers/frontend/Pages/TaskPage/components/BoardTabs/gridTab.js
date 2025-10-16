import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Icon, Input, Text } from '@chakra-ui/react';
import { DndContext } from '@dnd-kit/core';
import { horizontalListSortingStrategy, SortableContext } from '@dnd-kit/sortable';
import { GoPlus } from 'react-icons/go';
import SortableColumn from '../../SortableColumn';
import { generateSlug } from '@ZUtils/helper';
import { useFormikContext } from 'formik';

const GridTab = ({
    handleDragStart,
    sensors,
    handleDragEnd,
    setActiveColumn,
    setActiveCard,
    columns,
    openCardId,
    setOpenCardId,
    setOpenColumnInput,
    openColumnInput,
    setCurrentColumnId,
    setColumns
}) => {
    const { setFieldValue, handleSubmit } = useFormikContext();
    
    return (
        <Box overflowX="scroll">
            <Box
                px="2"
                padding="12px"
                display="flex"
                gap="12px"
                alignItems="flex-start"
                bg="#ffffff"
                minH="calc(100vh - 142px)"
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

                <Box
                    cursor="pointer"
                    display="flex"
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
                        <Box
                            cursor="pointer"
                            display="flex"
                            alignItems="center"
                            gap="2px"
                            borderWidth="1px"
                            borderRadius="4px"
                            borderColor="var(--zenboards-border-color)"
                            p="6px 10px"
                            width="100%"
                        >
                            <Icon as={GoPlus} size="sm" />
                            <Text fontSize="14px" whiteSpace="nowrap" fontWeight="600" color="var(--zenboards-text-color)">
                                {__('Add Another List', 'zenboards')}
                            </Text>
                        </Box>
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
        </Box>
    );
};

export default GridTab;
