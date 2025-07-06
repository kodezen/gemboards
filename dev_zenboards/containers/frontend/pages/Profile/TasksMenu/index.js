import { Box, Flex, Text } from '@chakra-ui/react';
import Tab from '@ZComponents/Tab';
import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { useDispatch, useSelector } from 'react-redux';
import { getDashboardTasks } from '@ZRedux/slices/tasksSlice/tasksSlice';
import UpcomingTab from './UpcomingTab';
import OverDueTab from './OverDueTab';
import CompletedTab from './CompletedTab';
import OthersTab from './OthersTab';


const Tasks = () => {
  const tasks = useSelector((state) => state.tasks);
  const [tabValue, setTabValue] = useState('upcoming');
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getDashboardTasks());
  }, []);

  const tabs = [
    {
      label: __('Upcoming', 'zenboards'),
      value: 'upcoming',
      content: <UpcomingTab tasks={tasks?.data?.upcoming} />
    },
    {
      label: __("Over Due", 'zenboards'),
      value: 'over_due',
      content: <OverDueTab tasks={tasks?.data?.overdue}/>
    },
    {
      label: __('Completed', 'zenboards'),
      value: 'completed',
      content: <CompletedTab tasks={tasks?.data?.completed} />
    },
    {
      label: __("Others", 'zenboards'),
      value: 'others',
      content: <OthersTab tasks={tasks?.data?.no_due_date}/>
    }
  ];

  return (
    <Box>
      <Flex
        justify="space-between"
        align="flex-start"
        mb={4}
      >
        <Box>
          <Text
            fontWeight="semibold"
            size="md" mb={2}
            color="gray.800"
          >
            {__("Task", 'zenboards')}
          </Text>
          <Text
            fontSize="sm"
            color="gray.600">
            {__("View, manage, and organize tasks by status to stay on top of your workflow.", 'zenboards')}
          </Text>
        </Box>
        {/* <Button
          size="sm"
          variant="outline"
          borderColor="gray.300"
          color="gray.700"
          bg="white"
          _hover={{ bg: 'gray.50' }}
          rightIcon={<Text fontSize="xs">▼</Text>}
        >
          {__("Design Team", 'zenboards')}
        </Button> */}
      </Flex>
      <Box
        bg="white"
        p={6}
        shadow="sm"
        display="flex"
        flexDirection="column"
        boxShadow="var(--zenboards-box-shadow)"
        borderRadius="6px"
        width="100%">
        <Tab
          defaultValue="upcoming"
          tabValue={tabValue}
          tabs={tabs}
          onValueChange={(e) => setTabValue(e.value)}
        />
      </Box>
    </Box>
  );
};

export default Tasks;