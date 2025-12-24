import React from 'react';
import { __ } from "@wordpress/i18n";
import { Flex, Spinner, Text } from "@chakra-ui/react";

const SeeMore = ({ isLoading, columns, }) => {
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
                        {__("Loading more cards...", "gemboards")}
                    </Text>
                </Flex>
            )}
        </>
    );
};

export default SeeMore;
