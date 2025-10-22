import { Box, Flex, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import MyTasksTab from '@ZBComponents/MyTasksTab';


const Tasks = () => {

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
        <MyTasksTab/>
      </Box>
    </Box>
  );
};

export default Tasks;