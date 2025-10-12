import { Box, Flex } from '@chakra-ui/react';
import React from 'react';
import AllTasks from './AllTasks';
import Sprint from './Sprint';
import StatusOverview from './StatusOverview';
import TaskThisWeek from './TasksThisWeek';
import { settingsContent } from '../../../../../../assets/scss/chakra';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getDashboardOverview } from '@ZRedux/slices/dashboardSlice/dashboardSlice';
import { useState } from 'react';
import {
  HStack,
  Skeleton,
  SkeletonCircle,
  SkeletonText,
  Stack,
} from "@chakra-ui/react"

const Overview = () => {
  const dashboard = useSelector((state) => state.dashboard.data);
  const [isLoading, setLoading] = useState(false)

  const dispatch = useDispatch();
  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        await dispatch(getDashboardOverview());
      } finally {
        setLoading(false);
      }
    })();
  }, [dispatch]);
  console.log(isLoading);
  if (isLoading) {
    return (
      <Stack
        gap="6"
        width="100%"
        height="100vh"
        justifyContent="center"
        alignItems="center"
        padding="6"
      >
        <HStack width="100%" maxW="800px">
          <SkeletonCircle size="10" />
          <SkeletonText noOfLines={2} width="100%" />
        </HStack>
        <Skeleton height="200px" width="100%" maxW="800px" />
      </Stack>
    )
  }

  return (
    <Flex {...settingsContent} gap={6} width="1072px">
      <AllTasks dashboardOverview={dashboard?.overview} />

      <Flex gap={4}>
        {/* Sprint is for pro features so now commented it when commnet out this ui will be auto fixed*/}
        {/* <Box flex={1} border='1px solid var(--zenboards-border-color)' borderRadius='6px' >
      <Sprint/>
      </Box> */}

        <Box flex={1} border='1px solid var(--zenboards-border-color)' borderRadius='6px'>
          <StatusOverview />
        </Box>
      </Flex>
      <TaskThisWeek />
    </Flex>
  );
};

export default Overview;