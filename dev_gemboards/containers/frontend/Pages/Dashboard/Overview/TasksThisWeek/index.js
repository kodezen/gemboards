import React from 'react';
import { Avatar, AvatarGroup, Box, Button, Flex, Table, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getDashboardWeekTasks } from '@GemBoardsRedux/slices/dashboardSlice/dashboardSlice';
import moment from 'moment';
import { IoFlagSharp } from 'react-icons/io5';
import GemBoardsTooltip from '@GemBoardsComponents/GemBoardsTooltip';
import { is_pro, sliceString } from '@GemBoardsUtils/helper';
import NoData from '@GemBoardsComponents/NoData';

const tableHeaders = [
  { label: __('Name', 'gemboards'), htmlWidth: "52%", textAlign: "left" },
  { label: __('Assignees', 'gemboards'), htmlWidth: "12%", textAlign: "left" },
  { label: __('End Date', 'gemboards'), htmlWidth: "12%", textAlign: "left" },
  { label: __('Priority', 'gemboards'), htmlWidth: "12%", textAlign: "left" },
  { label: __('Stage', 'gemboards'), htmlWidth: "12%", textAlign: "end" },
];

const TaskThisWeek = () => {
  const dashboard = useSelector((state) => state.dashboard.data);
  const dispatch = useDispatch();
  useEffect(() => {
    if (is_pro && (!dashboard.weekTasks || (dashboard.weekTasks && !dashboard.weekTasks?.length <= 1))) {
      dispatch(getDashboardWeekTasks());
    }
  }, [])

  {/* Tasks some data issues can not be fixed because of tasks boards issues i can not create dynamic data for it */ }
  return (
    <>
      {dashboard?.weekTasks?.length === 0 ? (
        <Box borderRadius='4px' border='1px solid var(--gemboards-border-color)'>
          <Table.Root variant="unstyled">
            <Table.Header>
              <Table.Row borderBottom='1px solid var(--gemboards-border-color)'>
                <Table.Cell colSpan={3} border='none' fontSize="1rem" fontWeight="500" color="var(--gemboards-font-black)">
                  {__('Tasks this week', 'gemboards')}
                </Table.Cell>
              </Table.Row>
              <Table.Row borderBottom='1px solid var(--gemboards-border-color)'>
                {tableHeaders.map((header, index) => (
                  <Table.Cell
                    key={index}
                    fontSize="14px"
                    fontWeight="500"
                    lineHeight="20px"
                    color="var(--gemboards-gray-color)"
                    border="none"
                    htmlWidth={header?.htmlWidth}
                  >
                    {header?.label}
                  </Table.Cell>
                ))}
              </Table.Row>
            </Table.Header>
          </Table.Root>
          <Flex alignItems="center" justifyContent="center" height="60vh">
            <NoData
              title={__('No data found!', 'gemboards')}
              subTitle={__('No newly created tasks have been logged in the project recently', 'gemboards')}
              nothingFound={true}
            />
          </Flex>
        </Box>
      ) : (
        <Table.Root mb="24px" variant="unstyled" borderRadius='4px' border='1px solid var(--gemboards-border-color)'>
          <Table.Header>
            <Table.Row border='1px solid var(--gemboards-border-color)'>
              <Table.Cell colSpan={3} border='none' fontSize="1rem" fontWeight="500" color="var(--gemboards-font-black)">
                {__('Tasks this week', 'gemboards')} 
              </Table.Cell>
              {/* <Table.Cell colSpan={2} border='none' textAlign='right'>
                <Button color='var(--gemboards-primary-color)' variant='plain' padding={0}>
                  {__('View All', 'gemboards')}
                </Button>
              </Table.Cell> */}
            </Table.Row>
            <Table.Row border='1px solid var(--gemboards-border-color)'>
              {tableHeaders.map((header, index) => (
                <Table.Cell
                  key={index}
                  fontSize="14px"
                  fontWeight="500"
                  lineHeight="20px"
                  color="var(--gemboards-gray-color)"
                  border="none"
                  htmlWidth={header?.htmlWidth}
                >
                  {header?.label}
                </Table.Cell>
              ))}
            </Table.Row>
          </Table.Header>

          <Table.Body borderInline='1px solid var(--gemboards-border-color)'>
            {dashboard?.weekTasks?.slice(0, 5)?.map((item) => {
              const priorityColors = {
                high: "#C9372C",
                medium: "#E2B203",
                low: "#454F59"
              };

              return (
                <Table.Row
                  key={item?.id}
                  borderBottom="1px solid var(--gemboards-border-color)"
                  _even={{ bg: 'transparent' }}
                  _hover={{ bg: 'transparent' }}
                >
                  <Table.Cell
                    color="var(--gemboards-font-black)"
                    fontSize="14px"
                    fontWeight="400"
                    lineHeight="20px"
                    display="flex"
                    gap="16px"
                    htmlWidth="52%"
                    width="100%"
                  >
                    {item?.title && item?.title?.length > 30 ? (
                      <GemBoardsTooltip content={item?.title} delay={100} suffix="board-title">
                        <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--gemboards-font-black)" userSelect="none" whiteSpace="nowrap" cursor="pointer" _hover={{ color: "var(--gemboards-primary-color)" }}>
                          {sliceString(item?.title, 30, "...")}
                        </Text>
                      </GemBoardsTooltip>
                    ) : (
                      item?.title
                    )}

                    {item?.labels?.length > 0 ? (
                      <Flex gap="6px" align="center">
                        {item.labels.map((label) => (
                          <Box
                            key={label.id}
                            p="2px 6px"
                            borderRadius="4px"
                            fontSize="12px"
                            fontWeight="400"
                            lineHeight="16px"
                            bg={label?.bg_color}
                            color={label?.text_color}
                          >
                            {label?.name}
                          </Box>
                        ))}
                      </Flex>
                    ) : (
                      ""
                    )}
                  </Table.Cell>

                  <Table.Cell
                    color="var(--gemboards-font-black)"
                    fontSize="14px"
                    fontWeight="500"
                    border="none"
                    htmlWidth="12%"
                  >
                    {item?.assignee?.length > 0 ? (
                      <AvatarGroup gap="0" spaceX="-3" boxSize="24px" size="xs">
                        {item?.assignee?.map((assignee, index) => (
                          <Avatar.Root key={index} boxSize="24px">
                            <Avatar.Fallback name={assignee?.name} />
                            <Avatar.Image src={assignee?.avatar} />
                          </Avatar.Root>
                        ))}
                      </AvatarGroup>
                    ) : (
                      __('N/A', 'gemboards')
                    )}
                  </Table.Cell>

                  <Table.Cell
                    fontWeight="500"
                    color="var(--gemboards-font-black)"
                    fontSize="14px"
                    border="none"
                    htmlWidth="12%"
                  >
                    {item?.due_date ? moment(item?.due_date).format("MMM DD, YY") : __('N/A', 'gemboards')}
                  </Table.Cell>

                  <Table.Cell htmlWidth="12%">
                    <Text
                      fontSize="12px"
                      fontWeight="500"
                      lineHeight="16px"
                      color={priorityColors[item?.priority?.slug] || "#454F59"}
                      textTransform="capitalize"
                      display="flex"
                      alignItems="center"
                      gap="4px"
                    >
                      {item?.priority?.slug ? (
                        <><IoFlagSharp color={priorityColors[item?.priority?.slug] || "#454F59"} /> {item?.priority?.slug}</>
                      ) : (
                        <Text
                          fontWeight="500"
                          color="var(--gemboards-font-black)"
                          fontSize="14px"
                        >
                          {__('N/A', 'gemboards')}
                        </Text>
                      )}
                    </Text>
                  </Table.Cell>

                  <Table.Cell
                    fontWeight="500"
                    color="var(--gemboards-font-black)"
                    fontSize="14px"
                    htmlWidth="12%"
                  >
                    {item?.stage ? item?.stage : __('N/A', 'gemboards')}
                  </Table.Cell>
                </Table.Row>
              );
            })}
          </Table.Body>
        </Table.Root>
      )}
    </>
  );
};

export default TaskThisWeek;
