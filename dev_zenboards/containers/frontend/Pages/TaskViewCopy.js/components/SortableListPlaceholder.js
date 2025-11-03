
import { Box, Text, VStack } from '@chakra-ui/react';
import { useSortable } from '@dnd-kit/sortable';
import { __ } from '@wordpress/i18n';
import React from 'react';

const SortableListPlaceholder = ({ card, column }) => {
    const isCard = !!card;
    const title = isCard ? card?.title : column?.title;
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: card ? `card-${card?.id}` : `column-${column?.id}` });
    console.log({ attributes, listeners, setNodeRef, transform, transition, isDragging })

    return (
        <Box
            // width={isCard ? '250px' : '256px'}
            // minHeight={isCard ? '100px' : 'auto'}
            minHeight='40px'
            background="#fff"
            boxShadow="0px 4px 8px rgba(0,0,0,0.15)"
            padding="12px"
            borderRadius="6px"
            opacity="0.7"
            transform="scale(1.02)"
            transition="transform 0.1s ease"
            display="flex"
            flexDirection="column"
            // width='100%'
        >
            {/*  Column or Card title */}
            <Text
                fontWeight="600"
                fontSize="14px"
                color="var(--zenboards-text-color)"
                isTruncated
                mb="8px"
            >
                {title || (isCard ? 'Card' : 'Column')}
            </Text>

            <Box
                background="var(--zenboards-border-color)"
                height="1px"
                width="100%"
                margin="6px 0 12px 0"
            />

            {/* If column — render ghost placeholders for its cards */}
            {!isCard && (
                <VStack
                    align="stretch"
                    spacing="6px"
                    maxHeight="400px"
                    overflow="hidden"
                >
                    {(column?.cards?.length ?? 0) > 0 ? (
                        column.cards.slice(0, 4).map((c) => (
                            <Box
                                key={c.id}
                                background="#F6F7F8"
                                border="1px solid var(--zenboards-border-color)"
                                borderRadius="4px"
                                padding="8px"
                                boxShadow="0 1px 2px rgba(0,0,0,0.08)"
                                textOverflow="ellipsis"
                                whiteSpace="nowrap"
                                overflow="hidden"
                                fontSize="13px"
                                color="var(--zenboards-text-color)"
                                // minH={'100px'}
                                minH='40px'
                            >
                                {c.title || 'Untitled Task'}
                            </Box>
                        ))
                    ) : (
                        <Text fontSize="12px" color="gray.500" textAlign="center">
                            {__('No cards' , 'zenboards')}
                        </Text>
                    )}

                    {(column?.cards?.length ?? 0) > 4 && (
                        <Text fontSize="12px" color="gray.400" textAlign="center">
                            +{column.cards.length - 4} more…
                        </Text>
                    )}
                </VStack>
            )}
        </Box>
    );
};

export default SortableListPlaceholder;
