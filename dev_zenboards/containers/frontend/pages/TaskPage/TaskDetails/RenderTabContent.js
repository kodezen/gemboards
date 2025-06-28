import React from 'react';
import { __ } from '@wordpress/i18n';
import { AvatarFallback, AvatarImage, AvatarRoot, Flex, Text } from '@chakra-ui/react';

const RenderTabContent = ({ data }) => {
    return (
        <Flex flexDirection="column" gap="12px" width="100%" alignItems="flex-start">
            {data?.map((item) => (
                <Flex gap="8px" width="100%" alignItems="center">
                    <AvatarRoot size="xs" key={item.id}>
                        <AvatarFallback name={item.author} />
                        <AvatarImage src={item.avatar} />
                    </AvatarRoot>
                    <Flex flexDirection="column" gap="4px" bg="gray.100" borderRadius="4px" padding="8px">
                        <Flex gap="8px">
                            <Text
                                fontSize="14px"
                                fontWeight="600"
                                color="#161A1D"
                            >
                                {__(item.author, "zenboards")}
                            </Text>
                            <Text
                                fontSize="12px"
                                fontWeight="400"
                                color="#454F59"
                            >
                                {__(item.date_time, "zenboards")}
                            </Text>
                        </Flex>
                        <Text
                            fontSize="14px"
                            fontWeight="400"
                            color="#161A1D"
                        >
                            {__(item.content, "zenboards")}
                        </Text>
                    </Flex>
                </Flex>
            ))}
        </Flex>
    )
}

export default RenderTabContent;