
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
    <Flex direction="column" gap={6} width={{base: "100%", sm: "100%", md: "100%", xl: "1024px"}} margin="0 auto" padding="16px" overflowY="auto" height="calc(100vh - 142px)">
      <AllTasks dashboardOverview={dashboard?.overview} />

      <Flex flexWrap="wrap" gap={4}>
          <StatusOverview statusOverview={dashboard?.statusOverview}/>
          <Sprint />
      </Flex>

      <TaskThisWeek />
    </Flex>
  );
};

export default Overview;