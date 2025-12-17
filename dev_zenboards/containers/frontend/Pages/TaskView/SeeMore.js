import React from 'react';
import { __ } from "@wordpress/i18n";
import { Flex, Spinner, Text } from "@chakra-ui/react";

const SeeMore = ({ isLoading, columns, hasMore, }) => {
    return (
        <>
            {isLoading && columns.length > 0 && (
                <Flex
                    justifyContent="center"
                    alignItems="center"
                    padding="16px"
                    gap="8px"
                >
                    <Spinner size="sm" />
                    <Text fontSize="14px" color="gray.600">
                        {__("Loading more cards...", "zenboards")}
                    </Text>
                </Flex>
            )}

            {!hasMore && columns.length > 0 && (
                <Flex
                    justifyContent="center"
                    alignItems="center"
                    padding="16px"
                >
                    <Text fontSize="14px" color="var(--zenboards-font-color)" textAlign="center">
                        {__("All cards loaded", "zenboards")}
                    </Text>
                </Flex>
            )}
        </>
    );
};

export default SeeMore;
