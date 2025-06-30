import { Box, Heading, Text } from '@chakra-ui/react';
import React from 'react';

const Activities = () => {
    return (
        <Box
        >
            <Text
                fontWeight="semibold"
                size="md"
                mb={4}
                color="gray.800"
            >
                Activities
            </Text>
            <Box
                bg='white'
                flex={1}
                mr={4}
                gap='24px'
                p={6}
            >
                <Text color="gray.500">No recent activities</Text>
            </Box>
        </Box>
    );
};

export default Activities;