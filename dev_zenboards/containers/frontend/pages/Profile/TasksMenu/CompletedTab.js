import React from 'react';
import { Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';

const CompletedTab = () => {
    return (
        <Text
            color="gray.500"
        >
            {__("No completed tasks", 'zenboards')}
        </Text>
    );
};

export default CompletedTab;