import {
    Box,
    Flex,
    HStack,
    Skeleton,
    SkeletonCircle,
    SkeletonText,
    VStack,
} from "@chakra-ui/react"

const GroupLoading = () => {
    return (
        <VStack
            maxW={{ base: "100%", sm: "100%", md: "100%", lg: "100%", xl: "980px" }}
            minW={{ base: "100%", sm: "100%", md: "100%", lg: "100%", xl: "980px" }}
            marginLeft={{ xl: "300px" }} 
            marginTop="24px"
            spacing={6}
            align="stretch"
        >
            <Skeleton h="150px" w="full" />
            <Flex px={6} mt={-12} align="end" justify="space-between">
                <HStack spacing={4}>
                    <SkeletonCircle size="20" />
                </HStack>
            </Flex>

            <HStack spacing={3} justifyContent="space-between">
                <VStack spacing={2} align="start">
                    <Skeleton h="6" w="40" />
                    <Skeleton h="4" w="32" />
                </VStack>

                <HStack spacing={3}>
                    <Skeleton h="8" w="20" rounded="md" />
                    <Skeleton h="8" w="28" rounded="md" />
                    <Skeleton h="8" w="8" rounded="full" />
                </HStack>
            </HStack>

            <Flex px={6} gap={6} align="start">
                <VStack flex="2" spacing={6} align="stretch">
                    <Box p={4} borderWidth="1px" rounded="md">
                        <HStack spacing={3}>
                            <SkeletonCircle size="10" />
                            <Skeleton h="10" width="50%" rounded="md" />
                        </HStack>
                        <Skeleton mt={4} h="8" w="24" rounded="md" />
                    </Box>

                    <Box p={6} borderWidth="1px" rounded="md">
                        <SkeletonText noOfLines={2} spacing="4" />
                        <Skeleton mt={4} h="40" />
                    </Box>
                </VStack>

                <VStack flex="1" spacing={6} align="stretch">
                    <Box p={4} borderWidth="1px" rounded="md">
                        <Skeleton h="5" w="24" mb={4} />
                        <HStack spacing={2}>
                            <SkeletonCircle size="10" />
                            <SkeletonCircle size="10" />
                            <SkeletonCircle size="10" />
                        </HStack>
                        <Skeleton mt={4} h="6" w="24" />
                    </Box>

                    <Box p={4} borderWidth="1px" rounded="md">
                        <Skeleton h="5" w="20" mb={4} />
                        <SkeletonText noOfLines={3} spacing="3" />
                    </Box>

                    <Box p={4} borderWidth="1px" rounded="md">
                        <Skeleton h="5" w="32" mb={4} />
                        <SkeletonText noOfLines={2} spacing="3" />
                    </Box>
                </VStack>
            </Flex>
        </VStack>
    )
}

export default GroupLoading;
