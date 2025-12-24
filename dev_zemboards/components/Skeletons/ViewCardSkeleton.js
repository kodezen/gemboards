import React from 'react';
import { Box, Flex, HStack, Skeleton, Stack } from "@chakra-ui/react"

const ViewCardSkeleton = () => {
    return (
        <>
            <Box borderBottom="1px solid var(--gemboards-border-color)" p="20px 24px">
                <Skeleton height="5" width="50%" />
            </Box>

            <Box p="16px 24px">
                <Skeleton height="48px" />
            </Box>

            <Flex direction="column" gap="32px" p="0px 24px" mt="16px">
                {[...Array(10)].map((_, i) => (
                    <Flex key={i} flex="1" gap="24px">
                        <Skeleton height="4" width="75px" />
                        <Skeleton height="4" width="calc(100% - 100px)" />
                    </Flex>
                ))}
            </Flex>
        </>
    );
};

export default ViewCardSkeleton;
