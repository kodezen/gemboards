
import React from 'react';
import { Text, Flex, Box } from '@chakra-ui/react';

const SubTopBar = ({ heading, children }) => {
    return (
        <Box
            w="100%"
            bg="white"
            p="4"
            flexDirection="column"
        >
            <Box align="center" gap="2.5">
                <Text
                    fontSize="20px"
                    fontWeight="600"
                    lineHeight="30px"
                    m="0"
                    p="0">
                    {heading}
                </Text>
            </Box>

            <Flex align="center" gap="4">
                {children}
            </Flex>
        </Box>
    );
};

export default SubTopBar;