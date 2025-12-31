import React from 'react';
import { Flex } from '@chakra-ui/react';
import SprintTasks from './SprintTasks';
import SprintChart from './SprintChart';
import { __ } from '@wordpress/i18n';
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
        <ComingSoon
          subtext={__("Currently you can check Sprint report tab for each sprint overview. We will notify you once this feature is ready", "gemboards")}
        />
      </Flex>
      {/* <SprintTasks />
      <SprintChart /> */}
    </BoxView>
  );
};

export default Sprint;