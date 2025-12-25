import React from 'react';
import { __ } from '@wordpress/i18n';
import { fontBold } from '../../../../../../../assets/scss/chakra';
import { Flex, Icon, Input, Text } from '@chakra-ui/react';
import { MdOutlineNumbers } from 'react-icons/md';

const SprintPoint = () => {
    return (
        <Flex alignItems="center" p="6px 0">
            <Flex gap={2} alignItems="center" minW="140px">
                <Icon boxSize="16px"><MdOutlineNumbers /></Icon>
                <Text {...fontBold}>
                    {__('Point', 'gemboards')}
                </Text>
            </Flex>

            <Input
                color="var(--gemboards-font-black) !important"
                borderColor="transparent"
                outline="transparent"
                _active="transparent"
                _focus={{ borderColor: "transparent" }}
                p={0}
                height="auto"
                placeholder={__('0', 'gemboards')}
                onBlur={() => {

                }}
            />
        </Flex>
    );
};

export default SprintPoint;
