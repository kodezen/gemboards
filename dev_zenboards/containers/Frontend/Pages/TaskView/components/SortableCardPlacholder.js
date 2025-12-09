import React from 'react';
import { Box, Text, VStack } from '@chakra-ui/react';
import { useSortable } from '@dnd-kit/sortable';

const SortableCardPlaceholder = ({ card, column }) => {
    const isCard = !!card;
    const title = isCard ? card?.title : column?.title;

    return (
        <Box
            width= '100%'
            background="#fff"
            boxShadow="0px 4px 8px rgba(0,0,0,0.15)"
            padding="12px"
            borderRadius="6px"
            opacity="0.7"
            // transform="scale(1.02)"
            transition="transform 0.1s ease"
            display="flex"
            flexDirection="column"
        >
            <Text
                fontWeight="600"
                fontSize="14px"
                color="var(--zenboards-text-color)"
                isTruncated
            >
                {title || (isCard ? 'Card' : 'Column')}
            </Text>
        </Box>
    );
};

export default SortableCardPlaceholder;
