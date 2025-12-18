import React from 'react';
import { Box, Flex, Skeleton, Stack } from "@chakra-ui/react"

const ListTabSkeleton = () => {
    return (
        <Box height="calc(100vh - 154px)" overflowY="auto" p="16px 12px 16px 16px">
            <Flex direction="column" gap="16px">
                {/* Column 1 */}
                <Stack gap="3">
                    {/* Column Header */}
                    {/* <Flex gap="2" align="center" h="32px">
                        <Skeleton width="20" height="6" borderRadius="4px" />
                    </Flex> */}

                    {/* Card Rows */}
                    <Stack gap="2" pl="6">
                        {[...Array(3)].map((_, i) => (
                            <Flex key={i} gap="3" align="center" p="3" borderRadius="4px" bg="gray.50">
                                <Skeleton width="4" height="5" borderRadius="2px" />
                                <Stack flex="1" gap="2">
                                    <Skeleton height="3" width="70%" borderRadius="2px" />
                                </Stack>
                                <Skeleton width="8" height="5" borderRadius="2px" />
                            </Flex>
                        ))}
                    </Stack>
                </Stack>

                {/* Column 2 */}
                <Stack gap="3">
                    {/* Column Header */}
                    {/* <Flex gap="2" align="center" h="32px">
                        <Skeleton width="20" height="6" borderRadius="4px" />
                    </Flex> */}

                    {/* Card Rows */}
                    <Stack gap="2" pl="6">
                        {[...Array(3)].map((_, i) => (
                            <Flex key={i} gap="3" align="center" p="3" borderRadius="4px" bg="gray.50">
                                <Skeleton width="4" height="5" borderRadius="2px" />
                                <Stack flex="1" gap="2">
                                    <Skeleton height="3" width="70%" borderRadius="2px" />
                                </Stack>
                                <Skeleton width="8" height="5" borderRadius="2px" />
                            </Flex>
                        ))}
                    </Stack>
                </Stack>

                {/* Column 3 */}
                <Stack gap="3">
                    {/* Column Header */}
                    {/* <Flex gap="2" align="center" h="32px">
                        <Skeleton width="20" height="6" borderRadius="4px" />
                    </Flex> */}

                    {/* Card Rows */}
                    <Stack gap="2" pl="6">
                        {[...Array(3)].map((_, i) => (
                            <Flex key={i} gap="3" align="center" p="3" borderRadius="4px" bg="gray.50">
                                <Skeleton width="4" height="5" borderRadius="2px" />
                                <Stack flex="1" gap="2">
                                    <Skeleton height="3" width="70%" borderRadius="2px" />
                                </Stack>
                                <Skeleton width="8" height="5" borderRadius="2px" />
                            </Flex>
                        ))}
                    </Stack>
                </Stack>
            </Flex>
        </Box>
    );
};

export default ListTabSkeleton;
