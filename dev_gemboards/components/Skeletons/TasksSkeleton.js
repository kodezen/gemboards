import {
  Box,
  Skeleton,
  SkeletonCircle,
  VStack,
  HStack,
  Stack,
  Flex,
} from "@chakra-ui/react";

const TopBarSkeleton = () => (
  <Flex
    justify="space-between"
    align="center"
    px="24px"
    py="16px"
    borderBottom="1px solid #E2E8F0"
  >
    <Skeleton height="20px" width="120px" />
    <HStack spacing="12px">
      <SkeletonCircle boxSize="32px" />
      <SkeletonCircle boxSize="32px" />
      <Skeleton height="32px" width="80px" borderRadius="6px" />
    </HStack>
  </Flex>
);

const TaskCardSkeleton = () => (
  <Box
    p="12px"
    bg="white"
    borderRadius="8px"
    borderWidth="1px"
    boxShadow="sm"
  >
    <Skeleton height="20px" mb="12px" />
    <Skeleton height="30px" mb="8px" />
    <Skeleton height="25px" width="50%" />
  </Box>
);

const TaskColumnSkeleton = () => (
  <VStack
    align="stretch"
    p="16px"
    w="250px"
    bg="gray.50"
    borderRadius="8px"
    border="1px solid"
    borderColor="gray.200"
    minH="200px"
  >
    <HStack justify="space-between" w="100%">
      <Skeleton height="20px" width="150px" />
    </HStack>

    <Stack spacing="16px" mt="16px">
      <TaskCardSkeleton />
    </Stack>

    <Skeleton height="30px" mt="auto" />
  </VStack>
);

const TaskSkeleton = () => {
  return (
    <Box>
      <TopBarSkeleton />

      <HStack align="flex-start" spacing="24px" overflowX="auto" p="16px">
        <TaskColumnSkeleton />
        <TaskColumnSkeleton />
        <TaskColumnSkeleton />
        <Box
          p="16px"
          w="200px"
          h="50px"
          border="1px dashed"
          borderRadius="8px"
          borderColor="gray.300"
        >
          <Skeleton height="20px" width="80%" />
        </Box>
      </HStack>
    </Box>
  );
};

export default TaskSkeleton;
