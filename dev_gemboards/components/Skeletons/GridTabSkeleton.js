import React from 'react';
import { Flex, HStack, Skeleton, SkeletonCircle, Stack, } from "@chakra-ui/react"

const GridTabSkeleton = () => {
    return (
        <Flex gap={2} p={6}>
            <Skeleton height="96px" width="256px" />
            <Flex direction="column" gap={2}>
                <Skeleton height="96px" width="256px" />
                <Skeleton height="96px" width="256px" />
            </Flex>
            <Flex direction="column" gap={2}>
                <Skeleton height="96px" width="256px" />
                <Skeleton height="96px" width="256px" />
                <Skeleton height="96px" width="256px" />
                <Skeleton height="96px" width="256px" />
            </Flex>
            <Skeleton height="96px" width="256px" />
            <Skeleton height="96px" width="256px" />
            <Flex direction="column" gap={2}>
                <Skeleton height="96px" width="256px" />
                <Skeleton height="96px" width="256px" />
            </Flex>
        </Flex>
    );
};

export default GridTabSkeleton;
