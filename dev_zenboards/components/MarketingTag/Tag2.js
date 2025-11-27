import React from 'react';
import { Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';

const Tag2 = () => {
    return (
        <Text
            fontSize="10px"
            fontWeight="500"
            lineHeight="14px"
            p="1px 4px"
            bg="linear-gradient(270deg, #4ade80 0%, #22c55e 100%)"
            borderRadius="4px"
            color="#fff"
        >
            {__('Coming Soon', 'zenboards')}
        </Text>
    );
};

export default Tag2;
