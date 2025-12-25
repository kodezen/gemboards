import React from 'react';
import { __ } from '@wordpress/i18n';
import BoxView from '@ZBComponents/BoxView/BoxView';
import { Flex } from '@chakra-ui/react';

const Burndown = () => {
    return (
        <Flex direction="column" gap="24px">
            <BoxView title={__('Burndown Chart', 'zencommunity')} width="100%">
            </BoxView>

            <BoxView title={__('Report: ', 'zencommunity')} subtitle={__('Scope changes log', 'zencommunity')} width="100%">
            </BoxView>

            <Flex gap="24px" flexWrap="wrap">
                <BoxView title={__('Incomplete work items', 'zencommunity')} width="calc(50% - 12px)">
                </BoxView>

                <BoxView title={__('Completed work items', 'zencommunity')} width="calc(50% - 12px)">
                </BoxView>
            </Flex>
        </Flex>
    );
};

export default Burndown;
