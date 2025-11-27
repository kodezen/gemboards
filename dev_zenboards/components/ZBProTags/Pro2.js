import React from 'react';
import { Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';

const Pro2 = () => {
    return (
        <Text
            fontSize="10px"
            fontWeight="500"
            lineHeight="14px"
            p="1px 4px"
            bg="linear-gradient(270deg, var(--orange-focusRing, #FB923C) 0%, var(--orange-emphasized, #FDBA74) 100%)"
            borderRadius="4px"
            color="#fff"
        >
            {__('Pro', 'zenboards')}
        </Text>
    );
};

export default Pro2;
