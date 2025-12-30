import React from 'react';
import { Badge, Box, Flex, Text } from '@chakra-ui/react';
import SprintTasks from './SprintTasks';
import SprintChart from './SprintChart';
import { __ } from '@wordpress/i18n';
import MarketingTag from '@GemBoardsComponents/MarketingTag';
import BoxView from '@GemBoardsComponents/BoxView/BoxView';
import ComingSoon from '@GemBoardsComponents/ComingSoon';

const Sprint = () => {
  return (
    <BoxView title={__("Sprint", "gemboards")} width="calc(50% - 8px)">
      <Flex
        flexDirection='column'
        justifyContent='center'
        alignItems='center'
        padding='24px 16px'
        height='100%'
      >
        <ComingSoon />
      </Flex>
      {/* <SprintTasks />
      <SprintChart /> */}
    </BoxView>
  );
};

export default Sprint;