import React from 'react';
import { __ } from '@wordpress/i18n';
import BoxView from '@ZBComponents/BoxView/BoxView';
import { Flex, Text } from '@chakra-ui/react';

const Velocity = () => {
    return (
        <Flex direction="column" gap="24px">
            <Text fontSize="24px" fontWeight="500" lineHeight="32px" color="var(--gemboards-font-black)">
                {__('Sprint reports', 'zencommunity')}
            </Text>

            <BoxView title={__('Velocity', 'zencommunity')} width="100%">
            </BoxView>

            <BoxView title={__('Sprint', 'zencommunity')} width="100%">
            </BoxView>
        </Flex>
    );
};

export default Velocity;
