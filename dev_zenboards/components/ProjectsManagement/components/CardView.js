import React from 'react';
import { Box, Text } from '@chakra-ui/react';

const CardView = ({title, children}) => {
    return (
        <Box border="1px solid var(--zenboards-border-color)" borderRadius="4px" width={{ base: "100%", lg: "calc(50% - 8px)" }}>
            <Text fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--zenboards-font-black)" padding="16px" borderBottom="1px solid var(--zenboards-border-color)">
                {title}
            </Text>
            <Box p={4}>
                {children}
            </Box>
        </Box>
    );
};

export default CardView;
