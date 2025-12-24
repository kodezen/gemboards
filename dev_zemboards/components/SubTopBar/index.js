
import React from 'react';
import { Text, Flex } from '@chakra-ui/react';

const SubTopBar = ({ heading, children }) => {
    return (
        <Flex
            w="100%"
            bg="white"
            p="4"
            borderBottomWidth="1px"
        >
            <Flex width="100%" justifyContent="space-between">
                <Text
                    fontSize="20px"
                    fontWeight="600"
                    lineHeight="30px"
                    m="0"
                    p="0"
                >
                    {heading}
                </Text>
                <Flex align="center" gap="4">
                    {children}
                </Flex>
            </Flex>
        </Flex>
    );
};

export default SubTopBar;
