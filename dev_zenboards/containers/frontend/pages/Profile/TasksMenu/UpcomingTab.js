import React from 'react';
import { Box, Button, Flex, Heading, Text } from '@chakra-ui/react';

const UpcomingTab = () => {
    return (
        <Box
            p={12}
            textAlign="center"
        >
            <Box mb={4}>
                <Box
                    w={16}
                    h={16}
                    bg="white"
                    borderRadius="lg"
                    mx="auto"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    border="1px solid"
                    borderColor="gray.200"
                >
                    <Text fontSize="2xl">📋</Text>
                </Box>
            </Box>
            <Heading size="md" mb={2} fontWeight="semibold">
                No upcoming task
            </Heading>
            <Text color="gray.500" fontSize="sm">
                No upcoming tasks found. You can start a new task
            </Text>
        </Box>
    );
};

export default UpcomingTab;