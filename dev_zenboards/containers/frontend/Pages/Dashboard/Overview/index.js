import { Box, Flex} from '@chakra-ui/react';
import React from 'react';
import AllTasks from './AllTasks';
import Sprint from './Sprint';
import StatusOverview from './StatusOverview';
import TaskThisWeek from './TasksThisWeek';
import { settingsContent } from '../../../../../../assets/scss/chakra';

const Overview = () => {
  return (
    <Flex {...settingsContent} gap={6} width="1072px">      
    <AllTasks/>

    <Flex gap={4}>
      <Box flex={1} border='1px solid var(--zenboards-border-color)' borderRadius='6px' >
      <Sprint/>
      </Box>

      <Box flex={1} border='1px solid var(--zenboards-border-color)' borderRadius='6px'>
      <StatusOverview/>
      </Box>
    </Flex>
    <TaskThisWeek/>
    </Flex>
  );
};

export default Overview;