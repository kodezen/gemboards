import {
  Box,
  Skeleton,
  SkeletonText,
  SkeletonCircle,
  HStack,
  Flex,
} from "@chakra-ui/react";

const BoardCardSkeleton = () => (
  <Box
    p="16px"
    borderWidth="1px"
    borderRadius="4px"
    w="300px"
    bg="white"
    boxShadow="sm"
  >
    <HStack justify="space-between" mb="8px">
      <Skeleton height="20px" width="100px" />
      <Skeleton height="24px" width="50px" borderRadius="9999px" />
    </HStack>
    <SkeletonText noOfLines={1} spacing="8px" mb="16px" />
    <HStack justify="space-between">
      <HStack spacing="8px">
        <SkeletonCircle boxSize="24px" />
        <SkeletonCircle boxSize="24px" />
      </HStack>
      <Skeleton height="16px" width="40px" />
    </HStack>
  </Box>
);

const BoardsSkeleton = () => {
  return (
    <Flex gap="16px">
      <BoardCardSkeleton />
      <BoardCardSkeleton />
      <BoardCardSkeleton />
    </Flex>
  );
};

export default BoardsSkeleton;
