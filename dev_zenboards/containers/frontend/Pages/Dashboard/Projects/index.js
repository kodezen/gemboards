import React from 'react';
import { Flex } from '@chakra-ui/react';
import AssignedToMe from './AssignedToMe';
import RecentlyOpened from './RecentlyOpened';
import BookMark from './BookMark';

const Project = () => {
  return (
    <Flex direction="column" gap={6} width={{ base: "100%", sm: "100%", md: "100%", xl: "1024px" }} margin="0 auto" padding="16px" overflowY="auto" height="calc(100vh - 154px)">
      <Flex flexWrap="wrap" gap={4}>
        <RecentlyOpened />
        <BookMark />
      </Flex>

      <AssignedToMe />
    </Flex>
  );
};

export default Project;
