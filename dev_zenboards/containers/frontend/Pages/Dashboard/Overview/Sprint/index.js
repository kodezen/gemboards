import { Box, Flex ,Text} from '@chakra-ui/react';
import React from 'react';
import SprintTasks from './SprintTasks';
import SprintChart from './SprintChart';
import { __ } from '@wordpress/i18n';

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
        {__('Sprint' , 'zenboards')}
      </Text>
      <SprintTasks/>
      <SprintChart/>
    </Flex>
  );
};

export default Sprint;