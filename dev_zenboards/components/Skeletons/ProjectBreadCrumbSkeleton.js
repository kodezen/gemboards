import React from 'react';
import { Box, HStack, SkeletonText, Stack } from '@chakra-ui/react';

const ProjectBreadCrumbSkeleton = () => {
    return (
        <Box padding="8px 16px 8px 6px" ml="12px" pt="16px" borderBottom="1px solid var(--zenboards-border-color)" height="49px">
            <HStack gap="4" w="50%">
                <SkeletonText noOfLines={1} />
                <SkeletonText noOfLines={1} />
                <SkeletonText noOfLines={1} />
            </HStack>
        </Box>
    );
};

export default ProjectBreadCrumbSkeleton;
