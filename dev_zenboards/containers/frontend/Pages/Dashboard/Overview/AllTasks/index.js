import React from 'react';
import { Flex, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import BoxView from '@ZBComponents/BoxView/BoxView';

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
            <BoxView width="calc(25% - 12px)">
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
            </BoxView>
          ))}
        </Flex>
    </>
  );
};

export default AllTasks;
