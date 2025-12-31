import React from 'react';
import { Box, Flex, Icon, Skeleton } from "@chakra-ui/react"
import { RiArrowRightSLine } from 'react-icons/ri';

const ViewCardSkeleton = () => {
    return (
        <>
            <Flex alignItems="center" borderBottom="1px solid var(--gemboards-border-color)" p="20px 24px">
                <Skeleton height="5" width="15%" />
                <Icon as={RiArrowRightSLine} boxSize="16px" margin="0 12px" />
                <Skeleton height="5" width="15%" />
            </Flex>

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
