import React, { useEffect, useState } from 'react';
import { Flex, Icon, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { LuSquareKanban } from "react-icons/lu";
import { LuFileX2 } from "react-icons/lu";
import { API, namespace } from "@ZBUtils/helper";
import BoxView from '@ZBComponents/BoxView/BoxView';
import BoxViewSkeleton from '@ZBComponents/Skeletons/BoxViewSkeleton';
import { useNavigate } from 'react-router-dom';

const RecentlyOpened = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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
        <BoxView title={__("Recently open boards", "gemboards")}>
          <BoxViewSkeleton />
        </BoxView>
      ) : (
        <BoxView title={__("Recently open boards", "gemboards")}>
          {data.length > 0 ? (
            <Flex direction='column' gap={2}>
              {data.map((item, index) => {
                console.log({item});
                return (
                  <Flex
                    key={index}
                    alignItems='center'
                    gap={2}
                    onClick={() =>
                      navigate(`/boards/${item?.id}`)
                    }
                  >
                    <Icon as={LuSquareKanban} color={item?.icon_color ? item?.icon_color : "var(--gemboards-font-color)"} boxSize="16px" />
                    <Text fontSize='14px' fontWeight='400' lineHeight='20px' color='var(--gemboards-gray-color)'>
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
                  {__('No recently opened items', 'gemboards')}
                </Text>
                <Text
                  textAlign='center'
                  paddingInline={4}
                  fontSize='0.875rem'
                  color='var(--gemboards-gray-color)'
                >
                  {__('You haven’t opened any items yet. Start by opening one to see it here.', 'gemboards')}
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
