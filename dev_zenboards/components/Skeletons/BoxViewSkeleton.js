import React from 'react';
import { Box, Flex, HStack, Skeleton, SkeletonCircle } from "@chakra-ui/react"

const BoxViewSkeleton = () => {
    return (
        <Box>
            <Flex direction="column" gap="16px">
                {[...Array(4)].map((_, i) => (
                    <HStack gap="4">
                        <SkeletonCircle size="5" />
                        <Skeleton height="5" width="80%" />
                    </HStack>
                ))}
            </Flex>
        </Box>
    );
};

export default BoxViewSkeleton;
