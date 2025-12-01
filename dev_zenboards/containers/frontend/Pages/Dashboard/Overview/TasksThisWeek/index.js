import React from 'react';
import { Avatar, AvatarGroup, Badge, Button, Table } from '@chakra-ui/react';
import { __, sprintf } from '@wordpress/i18n';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getDashboardWeekTasks } from '@ZBRedux/slices/dashboardSlice/dashboardSlice';

const tableHeaders = [
  __('Name', 'zenboards'),
  __('Assignees', 'zenboards'),
  __('End Date', 'zenboards'),
  __('Status', 'zenboards'),
  __('Priority', 'zenboards')
];

// Inline helper functions inside map
const getStatusBadgeColor = (slug) => {
  switch (slug) {
    case 'to-do':
      return { color: '#586774', bg: '#E0E4E8' };
    case 'in-progress':
      return { color: '#92310A', bg: '#FED7AA' };
    case 'done':
      return { color: '#1F845A', bg: '#BAF3DB' };
    default:
      return { color: '#000', bg: '#F1F1F1' };
  }
};

const TaskThisWeek = () => {
  const dashboard = useSelector((state) => state.dashboard.data);
  const dispatch = useDispatch();
  useEffect(() => {
    if(!dashboard.weekTasks || (dashboard.weekTasks && !dashboard.weekTasks?.length <= 1)) {
      dispatch(getDashboardWeekTasks());
    }
  }, [])

  {/* Tasks some data issues can not be fixed because of tasks boards issues i can not create dynamic data for it */ }
  return (
    <Table.Root mb="24px" variant="unstyled" borderRadius='4px' border='1px solid var(--zenboards-border-color)'>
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
        {dashboard?.weekTasks?.slice(0, 5)?.map((item) => {
          const formatStatusSlug = (slug) =>
            slug?.split('-')
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ');

          const statusSlug = item?.column?.slug;
          const { color, bg } = getStatusBadgeColor(statusSlug);
          const formattedStatus = formatStatusSlug(statusSlug);

          return (
            <Table.Row
              key={item?.id}
              borderBottom="1px solid var(--zenboards-border-color)"
              _even={{ bg: 'transparent' }}
              _hover={{ bg: 'transparent' }}
            >
              <Table.Cell
                color="var(--zenboards-font-black)"
                fontSize="0.875rem"
                border="none"
                display="flex"
                gap="16px"
              >
                {item?.title}
                {item?.labels?.length > 0 &&
                  item?.labels?.map((label, idx) => (
                    <Badge
                      key={idx}
                      bg={label?.bg_color}
                      color={label?.text_color}
                      borderRadius="4px"
                      boxShadow="0 0 1px 0 var(--gray-fg, #454F59) inset"
                      fontSize="12px"
                      fontWeight="400"
                      size="md"
                    >
                      {sprintf(__('%s', 'zenboards'), label?.name)}
                    </Badge>
                  ))}
              </Table.Cell>

              <Table.Cell
                color="var(--zenboards-font-black)"
                fontSize="0.875rem"
                border="none"
              >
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
                fontWeight="500"
                color="var(--zenboards-font-black)"
                fontSize="0.875rem"
                border="none"
              >
                {item?.data_time?.endDate}
              </Table.Cell>

              <Table.Cell fontSize="0.75rem" border="none" fontWeight="500">
                <Badge
                  size="md"
                  fontSize="0.75rem"
                  color={color}
                  bg={bg}
                  borderRadius="4px"
                >
                  {formattedStatus}
                </Badge>
              </Table.Cell>

              <Table.Cell>
                {item?.priority?.name}
              </Table.Cell>
            </Table.Row>
          );
        })}
      </Table.Body>
    </Table.Root>
  );
};

export default TaskThisWeek;
