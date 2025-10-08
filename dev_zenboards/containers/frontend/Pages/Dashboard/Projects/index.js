import { Box, Flex } from '@chakra-ui/react';
import React from 'react';
import AssignedToMe from './AssignedToMe';
import RecentlyOpened from './RecentlyOpened';
import BookMark from './BookMark';
import { settingsContent } from '../../../../../../assets/scss/chakra';

const Project = () => {
  return (
    <Flex {...settingsContent} >
      <Flex gap={4} paddingTop={2}>
        <Box flex={1}><RecentlyOpened/></Box>
        <Box flex={1}><BookMark/></Box>
      </Flex>
      <AssignedToMe/>
    </Flex>
  );
};

export default Project;