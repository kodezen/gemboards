import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';

const SortableGridPlaceholder = ({ card, column }) => {
    const isCard = !!card;
    const title = isCard ? card?.title : column?.title;

    return (
        <Box
            minHeight='20px'
            background="#fff"
            boxShadow="var(--zenboards-box-shadow)"
            padding="12px"
            borderRadius="6px"
            opacity="0.7"
            transform="scale(1.02)"
            transition="transform 0.1s ease"
            display="flex"
            flexDirection="column"
            width="100%"
            height="90px"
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

export default SortableGridPlaceholder;
