import { Box, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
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
                {__("Activities", 'gemboards')}
            </Text>
            <Box
                bg='white'
                flex={1}
                mr={4}
                gap='24px'
                p={6}
            >
                <Text
                color="gray.500"
                >
                {__("No recent activities", 'gemboards')}
                </Text>
            </Box>
        </Box>
    );
};

export default Activities;