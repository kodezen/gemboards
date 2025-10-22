import React from 'react';
import { Badge, Box, Flex, Text } from '@chakra-ui/react';
import SprintTasks from './SprintTasks';
import SprintChart from './SprintChart';
import { __ } from '@wordpress/i18n';
import MarketingTag from '@ZBComponents/MarketingTag';

const Sprint = () => {
  return (
    <Flex
      border='1px soldid var(--zenboards-border-color)'
      flexDirection='column'
    >
      <Text
        borderBottom="1px solid var(--zenboards-border-color)"
        fontWeight='500'
        padding={4}
      >
        {__('Sprint', 'zenboards')} <MarketingTag tag={__('Coming Soon', 'zenboards')} />
      </Text>
      <Badge colorPalette="yellow" size="lg" width="90%" margin="20px auto">{__('Feature coming soon', 'zenboards')}</Badge>
      {/* <SprintTasks />
      <SprintChart /> */}
    </Flex>
  );
};

export default Sprint;