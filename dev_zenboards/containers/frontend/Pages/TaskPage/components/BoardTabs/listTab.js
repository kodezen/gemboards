import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Icon, Input, Text } from '@chakra-ui/react';
import { DndContext, DragOverlay } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { adjustColor, generatePastelColor } from '../../helper.js';
import { BsThreeDots } from 'react-icons/bs';
import { GoPlus } from 'react-icons/go';
import SortableColumn from '../../SortableColumn';
import ColumnCard from '@ZComponents/Card/ColumnCard';
import ZBEditableText from '@ZComponents/Chakra/ZBEditableText';
import { generateSlug } from '@ZUtils/helper';
import { useFormikContext } from 'formik';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';

const ListTab = ({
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
        <Flex direction="column" padding="12px" gap="12px" alignItems="flex-start" minH="calc(100vh - 8vh)" >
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
                    items={columns.map(col => `column-${col.id}`)}
                    strategy={verticalListSortingStrategy}
                >
                {columns.map((column, index) => (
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
            </Flex>
    );
};

export default ListTab;