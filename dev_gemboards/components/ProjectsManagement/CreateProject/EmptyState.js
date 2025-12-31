import { Box, Flex } from '@chakra-ui/react';
import React from 'react';

const EmptyState = () => {
    return (
        <Flex justifyContent="center" gap={2} mt="10px" position='relative' zIndex="1">
            <Flex direction="column" gap={2} bg="#fff" height="84px" width="100px" p={2}>
                <Box width="100%" height="16px" bg="var(--gemboards-secondary-color)" />
                <Box width="100%" height="16px" bg="var(--gemboards-secondary-color)" />
                <Box width="100%" height="16px" bg="var(--gemboards-secondary-color)" />
                <Box width="100%" height="16px" bg="var(--gemboards-secondary-color)" />
            </Flex>
            <Flex direction="column" gap={2} bg="var(--gemboards-secondary-color)" height="64px" width="100px" p={1}>
                <Box width="100%" height="16px" bg="var(--gemboards-secondary-color)" />
                <Box width="100%" height="16px" bg="var(--gemboards-secondary-color)" />
            </Flex>
            <Flex direction="column" gap={2} bg="var(--gemboards-secondary-color)" height="100px" width="100px" p={1}>
                <Box width="100%" height="16px" bg="var(--gemboards-secondary-color)" />
                <Box width="100%" height="16px" bg="var(--gemboards-secondary-color)" />
                <Box width="100%" height="16px" bg="var(--gemboards-secondary-color)" />
                <Box width="100%" height="16px" bg="var(--gemboards-secondary-color)" />
            </Flex>
        </Flex>
    );
};

export default EmptyState;
