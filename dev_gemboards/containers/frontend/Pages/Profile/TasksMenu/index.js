import { Box, Flex, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import MyTasksTab from '@GemBoardsComponents/MyTasksTab';

const Tasks = () => {
  return (
    <>
      <Flex
        direction="column"
        gap="8px"
        mb={4}
      >
        <>
          <Text
            fontWeight="semibold"
            size="md" mb={2}
            color="gray.800"
          >
            {__("Task", 'gemboards')}
          </Text>

          <Text
            fontSize="sm"
            color="gray.600">
            {__("View, manage, and organize tasks by status to stay on top of your workflow.", 'gemboards')}
          </Text>
        </>
      </Flex>

      <MyTasksTab />
    </>
  );
};

export default Tasks;
