import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Icon, Text } from '@chakra-ui/react';
import { LuFileX2 } from 'react-icons/lu';

const NoData = ({
    icon = LuFileX2,
    title = __('No item found!', 'zencommunity'),
    subTitle = __('Add new item to get started', 'zencommunity'),
    buttons,
    borderWidth = "",
    padding = "24px",
    margin = "",
    boxShadow = "",
    borderRadius = "",
    key,
}) => {
    return (
        <Flex
            key={key}
            direction="column"
            justifyContent="center"
            alignItems="center"
            gap={4}
            bg="#fff"
            width="100%"
            padding={padding}
            margin={margin}
            borderWidth={borderWidth}
            borderRadius={borderRadius}
            boxShadow={boxShadow}
            height="fit-content"
        >
            <Icon as={icon} fontSize="32px" />
            <Text fontSize="16px" fontWeight="600" lineHeight="24px" color="var(--zenboards-font-color)">
                {/* translators: %s: title */}
                {sprintf(
                    __('%s', 'zencommunity'),
                    title,
                )}
            </Text>
            
            <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--zenboards-gray-color)">
                {/* translators: %s: title */}
                {sprintf(
                    __('%s', 'zencommunity'),
                    subTitle,
                )}
            </Text>
            {buttons}
        </Flex>
    );
};

export default NoData;
