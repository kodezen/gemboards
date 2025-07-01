
import React from 'react';
import { Text, Flex } from '@chakra-ui/react';

const SubTopBar = ({ heading, children }) => {
    return (
        <Flex
            w="100%"
            mx="auto"
            bg="white"
            p="4"
            align="center"
            justify="space-between"
        >
            <Flex align="center" gap="2.5">
                <Text fontSize="20px" fontWeight="500" lineHeight="30px" m="0" p="0">
                    {heading}
                </Text>
            </Flex>

            <Flex align="center" gap="4">
                {children}
            </Flex>
        </Flex>
    );
};

export default SubTopBar;
