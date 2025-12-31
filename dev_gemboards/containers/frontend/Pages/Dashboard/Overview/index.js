
import React from 'react';
import AllTasks from './AllTasks';
import Sprint from './Sprint';
import StatusOverview from './StatusOverview';
import TaskThisWeek from './TasksThisWeek';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getDashboardStatus } from '@GemBoardsRedux/slices/dashboardSlice/dashboardSlice';
import { useState } from 'react';
import {
  Flex,
} from "@chakra-ui/react";
import OverviewSkeleton from './overviewSkeleton';

const Overview = () => {
  const dashboard = useSelector((state) => state.dashboard.data);
  const [load, setLoad] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    setLoad(true)
    dispatch(getDashboardStatus());
    setLoad(false)
  }, []);

  return (
    <>
      {load ? (
        <OverviewSkeleton />
      ) : (
        <Flex direction="column" gap={6} width={{ base: "100%", sm: "100%", md: "100%", xl: "1024px" }} margin="0 auto" padding="16px">
          <AllTasks dashboardOverview={dashboard?.statusOverview?.overview} />

          <Flex flexWrap="wrap" gap={4}>
            <StatusOverview statusOverview={dashboard?.statusOverview?.status_overview} />
            <Sprint />
          </Flex>

          <TaskThisWeek />
        </Flex>
      )}
    </>
  );
};

export default Overview;
