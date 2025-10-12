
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
  Box,
  Flex,
} from "@chakra-ui/react";
import OverviewSkeleton from './overviewSkeleton';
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
  console.log(dashboard);
 if(isLoading){
  return (
   <OverviewSkeleton/>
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