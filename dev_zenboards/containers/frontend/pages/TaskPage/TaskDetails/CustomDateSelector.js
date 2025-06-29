import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex } from '@chakra-ui/react';


const CustomDateDropdown = ({ setIsOpen }) => {
    return (
        <Flex
            flexDirection="column"
            gap="8px"
            width="236px"
            borderRadius="8px"
            padding="12px"
            borderWidth="1px"
            position="absolute"
            top="236px"
            left="46px"
            zIndex="9999"
            bg="#FFF"
            boxShadow="0px 0px 1px 0px rgba(20, 26, 36, 0.30), 0px 2px 4px 0px rgba(20, 26, 36, 0.10)"
        >

        </Flex>
    );
};

export default CustomDateDropdown;