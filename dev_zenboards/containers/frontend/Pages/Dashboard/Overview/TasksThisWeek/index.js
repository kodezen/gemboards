import React from 'react';
import { Avatar, AvatarGroup, Badge, Button, Table } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getDashboardWeekTasks } from '@ZRedux/slices/dashboardSlice/dashboardSlice';

const tableHeaders = [
  __('Name', 'zenboards'),
  __('Assignees', 'zenboards'),
  __('End Date', 'zenboards'),
  __('Status', 'zenboards'),
  __('Priority', 'zenboards')
];

const TaskThisWeek = () => {
  const dashboard = useSelector((state) => state.dashboard.data);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getDashboardWeekTasks());
  }, [])

  return (
    <Table.Root variant="unstyled" borderRadius='4px' border='1px solid var(--zenboards-border-color)'>
      <Table.Header>
        <Table.Row border='1px solid var(--zenboards-border-color)'>
          <Table.Cell colSpan={3} border='none' fontSize="1rem" fontWeight="500" color="var(--zenboards-font-black)">
            {__('Tasks this week', 'zenboards')}
          </Table.Cell>
          <Table.Cell colSpan={2} border='none' textAlign='right'>
            <Button color='var(--zenboards-primary-color)' variant='plain' padding={0}>
              {__('View All', 'zenboards')}
            </Button>
          </Table.Cell>
        </Table.Row>
        <Table.Row border='1px solid var(--zenboards-border-color)'>
          {tableHeaders.map((header, index) => (
            <Table.Cell
              key={index}
              fontSize="0.875rem"
              color="var(--zenboards-gray-color)"
              border="none"
            >
              {header}
            </Table.Cell>
          ))}
        </Table.Row>
      </Table.Header>
      <Table.Body borderInline='1px solid var(--zenboards-border-color)'>
        {dashboard?.weekTasks[0]?.map((item) => (
          <Table.Row key={item.id} borderBottom='1px solid var(--zenboards-border-color)' _even={{ bg: "transparent" }}
            _hover={{ bg: "transparent" }}>
            <Table.Cell
              color='var(--zenboards-font-black)'
              fontSize="0.875rem"
              border='none'
              display='flex'
              gap='16px'
            >
              {item.title}
              { 
              item.bug === true ?
                  <Badge
                    colorPalette="red"
                    borderRadius='4px'
                    border='1px solid var(--zenboards-border-color)'
                    fontSize='0.75rem'
                    size='md'
                  >
                    {__('Bugs', 'zenboards')}
                  </Badge>
                  :
                  ''
              }
            </Table.Cell>
            <Table.Cell color='var(--zenboards-font-black)' fontSize="0.875rem" border='none'>
              <AvatarGroup gap="0" spaceX="-3" w="24px" h="24px" size="xs">
                {item?.assignee?.map((assignee, index) => (
                  <Avatar.Root key={index}>
                    <Avatar.Fallback name={assignee?.name} />
                    <Avatar.Image src={assignee?.avatar} />
                  </Avatar.Root>
                ))}
              </AvatarGroup>
            </Table.Cell>
            <Table.Cell
              fontWeight='500'
              color='var(--zenboards-font-black)'
              fontSize="0.875rem"
              border='none'
            >
              {item?.data_time?.endDate}
            </Table.Cell>
            <Table.Cell
              fontSize='0.75rem'
              border='none'
              fontWeight='500'
            >
              <Badge
                colorPalette={item.column?.status_slug === 'to-do' ? 'gray' : 'green'}
                size='md'
                fontSize='0.75rem'
              >
                {
                  item.column?.status_slug === 'to-do'
                    ?
                    <span>{__('To Do', 'zenboards')}</span>
                    :
                    <span>{__('Done', 'zenboards')}</span>
                }
              </Badge>
            </Table.Cell>
            <Table.Cell>
              {item.priority}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};
export default TaskThisWeek;