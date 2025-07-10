import React from 'react';
import { Box, Text } from '@chakra-ui/react';

const UpcomingTab = () => {
    return (
        <Box
            p={12}
            textAlign="center"
        >
            <Box mb={4}>
                {/* Here will be use empty state */}
               <Text>There is no upcoming tasks</Text>
            </Box>
        </Box>
    );
};

export default UpcomingTab;