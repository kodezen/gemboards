import React from 'react';
import {
  Box,
  Flex,
  Grid,
  GridItem,
  Skeleton,
  SkeletonCircle,
  SkeletonText,
  Stack,
} from "@chakra-ui/react";

const OverviewSkeleton=()=>{
    return (
          <Stack width="1072px" height="100vh" p={6} bg="white" gap={6} margin="0 auto">
      <Grid templateColumns="repeat(auto-fit, minmax(240px, 1fr))" gap={4}>
        {[1, 2, 3, 4].map((i) => (
          <Box
            key={i}
            border="1px solid var(--gemboards-border-color)"
            borderRadius="md"
            p={4}
          >
            <SkeletonText noOfLines={1} width="60px" mb={2} />
            <Skeleton height="24px" width="80px" mb={2} />
            <SkeletonText noOfLines={1} width="100px" />
          </Box>
        ))}
      </Grid>
      <Grid
        templateColumns={{ base: "1fr", md: "2fr 1fr" }}
        gap={4}
        alignItems="stretch"
      >
        <GridItem
          border="1px solid var(--gemboards-border-color)"
          borderRadius="md"
          p={4}
        >
          <SkeletonText mb={4} noOfLines={1} width="100px" />
          <Skeleton height="200px" />
        </GridItem>

        <GridItem
          border="1px solid var(--gemboards-border-color)"
          borderRadius="md"
          p={4}
        >
          <SkeletonText mb={4} noOfLines={1} width="100px" />
          <Flex justify="center" align="center" height="200px">
            <SkeletonCircle size="40" />
          </Flex>
        </GridItem>
      </Grid>
      <Box
        border="1px solid var(--gemboards-border-color)"
        borderRadius="md"
        p={4}
      >
        <SkeletonText noOfLines={1} width="100px" mb={4} />
        {[1, 2, 3, 4, 5,6,7].map((row) => (
          <Flex
            key={row}
            justify="space-between"
            align="center"
            py={2}
            borderBottom="1px solid var(--gemboards-border-color)"
          >
            <SkeletonText noOfLines={1} width="45%" />
            <SkeletonText noOfLines={1} width="25%" />
            <SkeletonText noOfLines={1} width="25%" />
            <SkeletonText noOfLines={1} width="25%" />
            <SkeletonText noOfLines={1} width="25%" />
            <SkeletonText noOfLines={1} width="25%" />
          </Flex>
        ))}
      </Box>
    </Stack>
    );
}

export default OverviewSkeleton;