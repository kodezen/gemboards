import { Flex, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import React from 'react';

const AllTasks = ({ dashboardOverview}) => {
  return (
    <Flex direction="column" gap={4} paddingTop={2}>
      {dashboardOverview.map((overview, index) => {
        const tasks = [
          {
            name: __('Unassigned', 'zenboards'),
            total_number: overview.unassigned_count,
            days: __('In last 7 days', 'zenboards'),
          },
          {
            name: __('Assigned', 'zenboards'),
            total_number: overview.assigned_count,
            days: __('In last 7 days', 'zenboards'),
          },
          {
            name: __('In progress', 'zenboards'),
            total_number: overview.in_progress_count,
            days: __('In last 7 days', 'zenboards'),
          },
          {
            name: __('Completed', 'zenboards'),
            total_number: overview.completed_count,
            days: __('In last 7 days', 'zenboards'),
          },
        ];

        return (
          <Flex key={index} gap={4}>
            {tasks.map((item, i) => (
              <Flex
                key={i}
                border="1px solid var(--zenboards-border-color)"
                padding={4}
                flexDirection="column"
                borderRadius="4px"
                gap={2}
                flex={1}
              >
                <Text fontSize="0.875rem" color="var(--zenboards-gray-color)">
                  {item.name}
                </Text>
                <Text
                  fontSize="1.875rem"
                  padding={0}
                  margin={0}
                  fontWeight="600"
                >
                  {item.total_number}
                </Text>
                <Text
                  color="var(--zenboards-gray-color)"
                  padding={0}
                  margin={0}
                  fontSize="0.75rem"
                >
                  {item.days}
                </Text>
              </Flex>
            ))}
          </Flex>
        );
      })}
    </Flex>
  );
};

export default AllTasks;
