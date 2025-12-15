import React, { useState, useEffect } from 'react';
import { Badge, Box, Table, Text } from '@chakra-ui/react';
import { GrFlag } from "react-icons/gr";
import { __ } from '@wordpress/i18n';
import { API, namespace } from "@ZBUtils/helper";
import { LuFlag } from 'react-icons/lu';

const AssignedToMe = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const assignedToMe = async () => {
      try {
        const res = await API.get(namespace + "dashboard/assigned-tasks");

        if (res?.data && Array.isArray(res.data)) {
          setData(res.data);
        } else {
          setData([]);
        }
      } catch (err) {
        console.error('Error fetching recently opened:', err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    assignedToMe();
  }, []);

  if (loading) {
    return (
      <Text fontSize='14px' color='var(--zenboards-gray-color)'>
        {__('Loading', 'zenboards')}
      </Text>
    );
  }

  return (
    <Table.Root variant='unstyled' border='1px solid var(--zenboards-border-color)' maxW={{ base: "100%", sm: "100%", md: "100%", xl: "1024px" }} >
      <Table.Header>
        <Table.Row border='1px solid var(--zenboards-border-color)'>
          <Table.Cell
            colSpan={4}
            border='none'
            fontSize="1rem"
            fontWeight="500"
            color="var(--zenboards-font-black)"
          >
            {__('Assigned to me', 'zenboards')}
          </Table.Cell>
        </Table.Row>

        <Table.Row border='1px solid var(--zenboards-border-color)'>
          <Table.Cell
            fontSize="14px"
            fontWeight="500"
            lineHeight="20px"
            color="var(--zenboards-gray-color)"
            border="none"
            htmlWidth="55%"
          >
            {__('Name', 'zenboards')}
          </Table.Cell>

          <Table.Cell
            fontSize="14px"
            fontWeight="500"
            lineHeight="20px"
            color="var(--zenboards-gray-color)"
            border="none"
            htmlWidth="15%"
          >
            {__('End Date', 'zenboards')}
          </Table.Cell>

          <Table.Cell
            fontSize="14px"
            fontWeight="500"
            lineHeight="20px"
            color="var(--zenboards-gray-color)"
            border="none"
            htmlWidth="15%"
          >
            {__('Status', 'zenboards')}
          </Table.Cell>

          <Table.Cell
            fontSize="14px"
            fontWeight="500"
            lineHeight="20px"
            color="var(--zenboards-gray-color)"
            border="none"
            htmlWidth="15%"
            textAlign="end"
          >
            {__('Priority', 'zenboards')}
          </Table.Cell>
        </Table.Row>
      </Table.Header>

      <Table.Body borderInline='1px solid var(--zenboards-border-color)'>
        {data.map((item) => {
          const priorityColors = {
            high: "#C9372C",
            medium: "#E2B203",
            low: "#454F59"
          };

          return (
            <Table.Row
              key={item.id}
              background="transparent"
              borderBottom='1px solid var(--zenboards-border-color)'
              _even={{ bg: "transparent" }}
              _hover={{ bg: "transparent" }}
            >
              <Table.Cell
                color='var(--zenboards-font-black)'
                fontSize="0.875rem"
                border='none'
                display='flex'
                gap='16px'
              >
                {item.title}
              </Table.Cell>
              
              <Table.Cell
                color='var(--zenboards-font-black)'
                fontSize="0.875rem"
                border='none'
                width='15%'
                fontWeight='500'
              >
                {item.end_Date}
              </Table.Cell>

              <Table.Cell
                fontSize='0.75rem'
                border='none'
                fontWeight='500'
              >
                <Badge
                  colorPalette={item.status === 'to-do' ? 'gray' : 'green'}
                  size='md'
                  fontSize='0.75rem'>
                  {
                    item.status === 'to-do'
                      ?
                      <span>{__('To Do', 'zenboards')}</span>
                      :
                      <span>{__('Done', 'zenboards')}</span>
                  }
                </Badge>
              </Table.Cell>

              <Table.Cell
                border='none'
                width='15%'
                textAlign='end'
              >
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
                    <><LuFlag color={priorityColors[item?.priority?.slug] || "#454F59"} /> {item?.priority?.slug}</>
                  ) : (
                    <Text
                      fontWeight="500"
                      color="var(--zenboards-font-black)"
                      fontSize="14px"
                    >
                      {__('N/A', 'zenboards')}
                    </Text>
                  )}
                </Text>
              </Table.Cell>
            </Table.Row>
          )
        })}
      </Table.Body>
    </Table.Root>
  );
};

export default AssignedToMe;
