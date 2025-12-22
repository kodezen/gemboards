import React from 'react';
import { Box, Flex, HStack, Skeleton, SkeletonCircle } from "@chakra-ui/react"

const ListTabSkeleton = () => {
    return (
        <Box height="calc(100vh - 154px)" overflowY="auto" p="16px 12px 16px 16px">
            <Flex direction="column" gap="16px">
                {[...Array(15)].map((_, i) => (
                    <HStack gap="4">
                        <SkeletonCircle size="5" />
                        <Skeleton height="5" width="80%" />
                    </HStack>
                ))}
            </Flex>
        </Box>
    );
};

export default ListTabSkeleton;
