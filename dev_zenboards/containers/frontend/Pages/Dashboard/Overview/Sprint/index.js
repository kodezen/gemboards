import React from 'react';
import { Badge, Box, Flex, Text } from '@chakra-ui/react';
import SprintTasks from './SprintTasks';
import SprintChart from './SprintChart';
import { __ } from '@wordpress/i18n';
import MarketingTag from '@ZBComponents/MarketingTag';
import BoxView from '@ZBComponents/BoxView/BoxView';

const Sprint = () => {
  return (
    <BoxView title={__("Sprint", "zenboards")} width="calc(50% - 8px)">
      <MarketingTag tag={__('Coming Soon', 'zenboards')} />
      {/* <SprintTasks />
      <SprintChart /> */}
    </BoxView>
  );
};

export default Sprint;