import React, { useEffect, useState } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { LuSquareKanban } from "react-icons/lu";
import { FaRegFolder } from "react-icons/fa6";
import { LuFileX2 } from "react-icons/lu";
import { API, namespace } from "@ZBUtils/helper";

const RecentlyOpened = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const recentlyOpened = async () => {
      try {
        const res = await API.get(namespace + "dashboard/recently-open");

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

    recentlyOpened();
  }, []);

  if (loading) {
    return (
      <Text fontSize='14px' color='var(--zenboards-gray-color)'>
        {__('Loading', 'zenboards')}
      </Text>
    );
  }

  return (
    <Flex
      border='1px solid var(--zenboards-border-color)'
      flexDirection='column'
      borderRadius='6px'
      height='100%'
    >
      <Text
        borderBottom="1px solid var(--zenboards-border-color)"
        fontWeight='500'
        padding={4}
      >
        {__('Recently open', 'zenboards')}
      </Text>

      {data.length > 0 ? (
        <Box height='100%'>
          {data.map((item, index) => (
            <Flex key={index} padding='12px 0px 12px 16px' flexDir='column' gap={3}>
              <Flex alignItems='center' gap={2}>
                <LuSquareKanban />
                <Text fontSize='0.875rem'>{__('Board', 'zenboards')}</Text>
                <Box color='var(--zenboards-gray-color)'>•</Box>
                <Text fontSize='0.75rem' color='var(--zenboards-gray-color)'>
                  {item.title}
                </Text>
              </Flex>
            </Flex>
          ))}
        </Box>
      ) : (
        <Box height='100%'>
          <Flex
            flexDirection='column'
            justifyContent='center'
            alignItems='center'
            padding='24px 16px'
            gap={4}
            height='100%'
          >
            <LuFileX2 size={30} />
            <Text fontWeight='600'>
              {__('No recently opened items', 'zenboards')}
            </Text>
            <Text
              textAlign='center'
              paddingInline={4}
              fontSize='0.875rem'
              color='var(--zenboards-gray-color)'
            >
              {__('You haven’t opened any items yet. Start by opening one to see it here.', 'zenboards')}
            </Text>
          </Flex>
        </Box>
      )}
    </Flex>
  );
};

export default RecentlyOpened;
