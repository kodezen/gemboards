import { Box, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import MyTasksTab from '@ZComponents/MyTasksTab';
import React from 'react';

const MyTasksTabContiner = () => {
    return (
        <Box display="flex" flexDirection="column" alignItems="start" gap="16px" w="100%">
            <Text fontSize="24px" fontWeight="600">{__('My Tasks', 'zenboards')}</Text>
            <Box
                display="flex"
                flexDirection="column"
                bg="#FFF"
                boxShadow="var(--zenboards-box-shadow)"
                borderRadius="6px"
                w="100%"
            >
                <MyTasksTab />
            </Box>
        </Box>
    );
};

export default MyTasksTabContiner;