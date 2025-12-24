import React from 'react';
import { SkeletonText, Stack } from '@chakra-ui/react';

const SidebarSkeleton = () => {
    return (
        <Stack gap="4" width="90%">
            <SkeletonText noOfLines={2} gap="4" mb="12px" />
            <SkeletonText noOfLines={3} gap="4" />
            <SkeletonText noOfLines={2} gap="4" mb="16px" />
            <SkeletonText noOfLines={2} gap="4" />
            <SkeletonText noOfLines={4} gap="4" mb="8px" />
            <SkeletonText noOfLines={3} gap="4" />
        </Stack>
    );
};

export default SidebarSkeleton;
