import React from 'react';
import { Box, Text } from '@chakra-ui/react';

const BoxView = ({title, children, width = "calc(50% - 8px)"}) => {
    return (
        <Box border="1px solid var(--gemboards-border-color)" borderRadius="4px" width={{ base: "100%", lg: width }}>
            {title && (
                <Text fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--gemboards-font-black)" padding="16px" borderBottom="1px solid var(--gemboards-border-color)">
                    {title}
                </Text>
            )}
            <Box p={4}>
                {children}
            </Box>
        </Box>
    );
};

export default BoxView;
