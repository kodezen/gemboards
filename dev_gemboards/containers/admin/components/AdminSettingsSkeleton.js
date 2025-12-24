import React, { useEffect, useState } from 'react';
import { Box, Flex, Skeleton, SkeletonText, Image } from '@chakra-ui/react';
import { settingsContent } from '../../../../assets/scss/chakra';

const AdminSettingsSkeleton = () => {
  return (
    <Flex flexDir="column" gap="16px" w="100%" margin={'140px auto'}
      {...settingsContent}
    >
      {/* Site Logo Section */}
      <Box
        bg="#FFF"
        border="1px solid #E2E8F0"
        borderRadius="4px"
        p="24px"
        boxShadow="var(--gemboards-box-shadow)"
      >
        <Flex justify="space-between" align="center" w="100%">
          <Flex flexDir="column" gap="12px" w="60%">
            <Skeleton height="16px" width="160px" />
            <SkeletonText noOfLines={2} spacing="3" />
            <Skeleton height="32px" width="90px" borderRadius="4px" />
          </Flex>
          <Skeleton
            height="90px"
            width="90px"
            borderRadius="6px"
          />
        </Flex>

        <Box  {...settingsContent} mt="24px">
          {[1, 2, 3, 4].map((i) => (
            <Flex
              key={i}
              justify="space-between"
              align="center"
              mb="20px"
            >
              <SkeletonText width="40%" noOfLines={2} spacing="2" />
              <Skeleton height="36px" width="224px" borderRadius="4px" />
            </Flex>
          ))}
        </Box>
      </Box>
    </Flex>
  );
};

export default AdminSettingsSkeleton;