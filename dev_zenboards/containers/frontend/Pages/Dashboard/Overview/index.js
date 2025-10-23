
import React from 'react';
import AllTasks from './AllTasks';
import Sprint from './Sprint';
import StatusOverview from './StatusOverview';
import TaskThisWeek from './TasksThisWeek';
import { settingsContent } from '../../../../../../assets/scss/chakra';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getDashboardOverview, getDashboardStatusOverview } from '@ZBRedux/slices/dashboardSlice/dashboardSlice';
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
  }, []);
  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        await dispatch(getDashboardStatusOverview());
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (isLoading) {
    return (
      <OverviewSkeleton />
    )
  }

  return (
    <Flex {...settingsContent} gap={6} width="1072px">
      <AllTasks dashboardOverview={dashboard?.overview} />

      <Flex gap={4}>
        <Box flex={1} border='1px solid var(--zenboards-border-color)' borderRadius='6px'>
          <StatusOverview statusOverview={dashboard?.statusOverview}/>
        </Box>
        
        <Box flex={1} border='1px solid var(--zenboards-border-color)' borderRadius='6px' >
          <Sprint />
        </Box>
      </Flex>
      <TaskThisWeek />
    </Flex>
  );
};

export default Overview;