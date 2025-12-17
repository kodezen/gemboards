import React from 'react';
import { Flex, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';

const AllTasks = ({ dashboardOverview }) => {
  const tasks = [
    {
      name: __('Unassigned', 'zenboards'),
      total_number: dashboardOverview?.unassigned_count || 0,
      days: __('In last 7 days', 'zenboards'),
    },
    {
      name: __('Assigned', 'zenboards'),
      total_number: dashboardOverview?.assigned_count || 0,
      days: __('In last 7 days', 'zenboards'),
    },
    {
      name: __('In progress', 'zenboards'),
      total_number: dashboardOverview?.in_progress_count || 0,
      days: __('In last 7 days', 'zenboards'),
    },
    {
      name: __('Completed', 'zenboards'),
      total_number: dashboardOverview?.completed_count || 0,
      days: __('In last 7 days', 'zenboards'),
    },
  ];

  return (
    <>
        <Flex flexWrap="wrap" gap={4}>
          {tasks.map((item, i) => (
            <Flex key={i} direction="column" gap={2} width="calc(25% - 12px)" border="1px solid var(--zenboards-border-color)" borderRadius="4px" padding="16px">
              <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--zenboards-font-color)">
                {item.name}
              </Text>

              <Text
                fontSize="30px"
                padding={0}
                margin={0}
                fontWeight="600"
                lineHeight="38px"
              >
                {item.total_number}
              </Text>

              <Text fontSize="12px" fontWeight="400" lineHeight="20px" color="var(--zenboards-font-color)">
                {item.days}
              </Text>
            </Flex>
          ))}
        </Flex>
    </>
  );
};

export default AllTasks;
