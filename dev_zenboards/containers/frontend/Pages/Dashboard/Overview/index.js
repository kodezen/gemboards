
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
  const [overViewLoading, setOverViewLoading] = useState(true)
  const [statusOverviewLoading, setStatusOverviewLoading] = useState(true)
  const dispatch = useDispatch();

  useEffect(() => {
    (async () => {
      setOverViewLoading(true);
      try {
          if(!dashboard?.overview) {
            await dispatch(getDashboardOverview());
          }
        }catch (e) {
          // console.log({e})
        } finally {
          setOverViewLoading(false);
        }
      })();
  }, []);

  useEffect(() => {
    (async () => {
      setStatusOverviewLoading(true);
      try {
        if(!dashboard?.statusOverview) {
          await dispatch(getDashboardStatusOverview());
        }
      } catch (e) {
        // console.log({e})
      } finally {
        setStatusOverviewLoading(false);
      }
    })();
  }, []);

  if (overViewLoading || statusOverviewLoading) {
    return (
      <OverviewSkeleton />
    )
  }

  return (
    <Flex direction="column" gap={6} width={{base: "100%", sm: "100%", md: "100%", xl: "1024px"}} margin="0 auto" padding="16px">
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