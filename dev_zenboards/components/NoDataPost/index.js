import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Icon, Text } from '@chakra-ui/react';
import { LuFileX2 } from 'react-icons/lu';
import ZCLabel from '@Components/Chakra/Labels/ZCLabel';

const NoDataPost = ({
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
            <ZCLabel
                // translators: %s: title
                label={sprintf(
                    __('%s', 'zencommunity'),
                    title,
                )}
                type='bold'
            />
            
            <ZCLabel
                // translators: %s: SubTitle
                label={sprintf(
                    __('%s', 'zencommunity'),
                    subTitle,
                )}
                type='simple'
                whiteSpace='nowrap'
            />
            {buttons}
        </Flex>
    );
};

export default NoDataPost;
