import { __ } from '@wordpress/i18n';
import React from 'react';
import { Text } from '@chakra-ui/react';

const OthersTab = () => {
    return (
        <Text
            color="gray.500">
        {__("No others tasks", 'zenboards')}    
        </Text>
    );
};

export default OthersTab;