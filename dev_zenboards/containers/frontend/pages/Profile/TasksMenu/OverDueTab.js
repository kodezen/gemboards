import { Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import React from 'react';

const OverDueTab = () => {
    return (
         <Text color="gray.500">{__("No overdue tasks", 'zenboards')}</Text>
    );
};

export default OverDueTab;