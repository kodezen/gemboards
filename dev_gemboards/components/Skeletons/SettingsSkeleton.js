import React from 'react';
import { Box, Flex, HStack, Skeleton, SkeletonCircle } from "@chakra-ui/react"
import { settingsContent } from '../../../assets/scss/chakra';

const SettingsSkeleton = () => {
    return (
        <Box {...settingsContent}>
            <Flex alignItems="center" justifyContent="space-between" gap="4" m="40px 0" p="16px 0" borderBottom="1px solid var(--gemboards-border-color)">
                <Flex direction="column" gap="1">
                    <Skeleton height="8" width="60px" />
                    <Skeleton height="5" width="100px" />
                </Flex>
                <Skeleton height="9" width="10%" />
            </Flex>

            <Flex direction="column" gap="1" mb="16px">
                <Skeleton height="8" width="60px" />
                <Skeleton height="5" width="200px" />
            </Flex>

            <Flex direction="column" gap="16px" p="24px 0">
                {[...Array(5)].map((_, i) => (
                    <Flex alignItems="flex-start" justifyContent="space-between" gap="4">
                        <Flex direction="column" gap="1">
                            <Skeleton height="8" width="60px" />
                            <Skeleton height="5" width="200px" />
                        </Flex>
                        <Skeleton height="9" width="20%" />
                    </Flex>
                ))}
            </Flex>
        </Box>
    );
};

export default SettingsSkeleton;
