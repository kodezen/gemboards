import { Box, Button, Flex, Heading, Text } from '@chakra-ui/react';
import Tab from '@ZComponents/Tab';
import React from 'react';

const tabs = [
  {
    label: 'Upcoming',
    value: 'upcoming',
    content: <><Box
      borderRadius="lg"
      p={12}
      textAlign="center"
      border="1px solid"
      borderColor="gray.100"
    >
      <Box mb={4}>
        <Box
          w={16}
          h={16}
          bg="white"
          borderRadius="lg"
          mx="auto"
          display="flex"
          alignItems="center"
          justifyContent="center"
          border="1px solid"
          borderColor="gray.200"
        >
          <Text fontSize="2xl">📋</Text>
        </Box>
      </Box>
      <Heading size="md" mb={2} fontWeight="semibold">
        No upcoming task
      </Heading>
      <Text color="gray.500" fontSize="sm">
        No upcoming tasks found. You can start a new task
      </Text>
    </Box></>
  },
  {
    label: 'Over Due',
    value: 'over_due',
    content: <>
      <Text color="gray.500">No overdue tasks</Text>
    </>
  },
  {
    label: 'Completed',
    value: 'completed',
    content: <>  <Text color="gray.500">No completed tasks</Text></>
  },
  {
    label: 'Others',
    value: 'others',
    content: <><Text color="gray.500">No other tasks</Text></>
  }
]
const TasksTab = () => {
  return (
    <Box>
      <Flex justify="space-between" align="flex-start" mb={4}>
        <Box>
          <Heading size="md" mb={2} color="gray.800">Task</Heading>
          <Text fontSize="sm" color="gray.600">
            View, manage, and organize tasks by status to stay on top of your workflow.
          </Text>
        </Box>
        <Button
          size="sm"
          variant="outline"
          borderColor="gray.300"
          color="gray.700"
          bg="white"
          _hover={{ bg: 'gray.50' }}
          rightIcon={<Text fontSize="xs">▼</Text>}
        >
          Design Team
        </Button>
      </Flex>
      <Box
        bg="white"
        borderRadius="lg"
        p={6}
        shadow="sm">
        <Tab

          tabs={tabs}
        />
      </Box>
    </Box>
  );
};

export default TasksTab;