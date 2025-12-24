import React, { useEffect, useState } from 'react';
import { Box, Flex, Icon, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { LuSquareKanban } from "react-icons/lu";
import { LuFileX2 } from "react-icons/lu";
import { API, namespace } from "@ZBUtils/helper";
import BoxView from '@ZBComponents/BoxView/BoxView';
import BoxViewSkeleton from '@ZBComponents/Skeletons/BoxViewSkeleton';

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

  return (
    <>
      {loading ? (
        <BoxView title={__("Recently open", "zenboards")}>
          <BoxViewSkeleton />
        </BoxView>
      ) : (
        <BoxView title={__("Recently open", "zenboards")}>
          {data.length > 0 ? (
            <Flex direction='column' gap={2}>
              {data.map((item, index) => {
                return (
                  <Flex alignItems='center' gap={2} key={index}>
                    <Icon as={LuSquareKanban} color={item?.icon_color ? item?.icon_color : "var(--zenboards-font-color)"} boxSize="16px" />
                    <Text fontSize='14px' fontWeight='400' lineHeight='20px'>{__('Board', 'zenboards')}</Text>
                    <Box color='var(--zenboards-gray-color)'>•</Box>
                    <Text fontSize='12px' fontWeight='400' lineHeight='16px' color='var(--zenboards-gray-color)'>
                      {item?.title}
                    </Text>
                  </Flex>
                )
              })}
            </Flex>
          ) : (
            <>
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
            </>
          )}
        </BoxView>
      )}
    </>
  );
};

export default RecentlyOpened;
