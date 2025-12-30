import React from 'react';
import { __, sprintf } from '@wordpress/i18n';
import { Flex, Icon, Image, Text } from '@chakra-ui/react';
import { LuFileX2 } from 'react-icons/lu';
import { plugin_root_url } from '@GemBoardsUtils/helper';

const NoData = ({
    icon = LuFileX2,
    title = __('No item found!', 'gemboards'),
    subTitle = __('Add new item to get started', 'gemboards'),
    buttons,
    borderWidth = "",
    padding = "24px",
    margin = "",
    boxShadow = "",
    borderRadius = "",
    key,
    nothingFound = false,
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
            {nothingFound ? (
                <Image src={plugin_root_url + "/assets/images/nothingFound.svg"} />
            ) : (
                <Icon as={icon} fontSize="32px" />
            )}
            <Text fontSize="16px" fontWeight="600" lineHeight="24px" color="var(--gemboards-font-color)">
                {/* translators: %s: title */}
                {sprintf(
                    __('%s', 'gemboards'),
                    title,
                )}
            </Text>
            
            <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--gemboards-gray-color)">
                {/* translators: %s: title */}
                {sprintf(
                    __('%s', 'gemboards'),
                    subTitle,
                )}
            </Text>
            {buttons}
        </Flex>
    );
};

export default NoData;
