import React, { useState, useEffect } from 'react';
import { Badge, Box, Table, Text } from '@chakra-ui/react';
import { GrFlag } from "react-icons/gr";
import { __ } from '@wordpress/i18n';
import { API, namespace } from "@ZBUtils/helper";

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
    <Table.Root variant='unstyled' border='1px solid var(--zenboards-border-color)' maxW={{base: "100%", sm: "100%", md: "100%", xl: "1024px"}} >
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
            fontSize="0.875rem"
            color="var(--zenboards-gray-color)"
            border="none"
          >
            {__('Name', 'zenboards')}
          </Table.Cell>

          <Table.Cell
            fontSize="0.875rem"
            color="var(--zenboards-gray-color)"
            border="none"
          >
            {__('End Date', 'zenboards')}
          </Table.Cell>

          <Table.Cell
            fontSize="0.875rem"
            color="var(--zenboards-gray-color)"
            border="none"
          >
            {__('Status', 'zenboards')}
          </Table.Cell>

          <Table.Cell
            fontSize="0.875rem"
            color="var(--zenboards-gray-color)"
            border="none"
            width='15%'
            textAlign='left'
          >
            {__('Priority', 'zenboards')}
          </Table.Cell>
        </Table.Row>
      </Table.Header>

      <Table.Body borderInline='1px solid var(--zenboards-border-color)'>
        {
          data.map((item) => (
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
                {item.name}
                {
                  item.bug === true
                    ?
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
                textAlign='center'
              >
                {
                  item.priority === 'high'
                    ?
                    <Box
                      color='#E2483D'
                      display='flex'
                      fontSize='0.75rem'
                      fontWeight='500'
                      alignItems='center'
                      justifyContent='flex-start'
                      gap='5px'
                    >
                      <GrFlag size={15} /> {__('High', 'zenboards')}
                    </Box>
                    :
                    <Text text>
                      {__('Low', 'zenboards')}
                    </Text>
                }
              </Table.Cell>
            </Table.Row>
          ))}
      </Table.Body>
    </Table.Root>
  );
};

export default AssignedToMe;
