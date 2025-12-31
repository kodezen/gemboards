import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Icon, Text } from '@chakra-ui/react';
import { LuBox } from 'react-icons/lu';

const ComingSoon = ({
    icon = LuBox,
    label = __('Coming soon', 'gemboards'),
    subtext = __('We will notify you once this feature is ready', 'gemboards'),
    color = "#22A06B",
}) => {
    return (
        <Flex direction="column" justifyContent="center" alignItems="center">
            <Icon as={icon} color={color} />
            <Text fontSize="18px" fontWeight="500" lineHeight="28px" color={color} margin="8px 0 2px 0">{label}</Text>
            <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="#738496" textAlign="center">{subtext}</Text>
        </Flex>
    );
};

export default ComingSoon;
