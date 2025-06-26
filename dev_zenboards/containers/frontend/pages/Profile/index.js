
import {
    Box,
    Flex,
    Heading,
    Text,
    Avatar,
    Badge,
    Button,
    VStack,
    HStack,
    Tabs,
    TabList,
    TabPanels,
    Tab,
    TabPanel,
    Switch,
    FormControl,
    FormLabel,
    Divider,
    useColorModeValue,
} from '@chakra-ui/react'

const Profile = () => {


    return (
        <Box minHeight="100vh"  maxWidth="1072px" mx="auto" bg="gray.50">
            <Box bg="white" borderBottomWidth={1} borderColor="gray.200">
                <Box maxWidth="100%" mx="auto" px={6} py={4}>
                    <Flex justifyContent="space-between" alignContent="center">
                        <HStack spacing={4}>
                            <Avatar.Root>
                                <Avatar.Fallback name="Saiful Islam" />
                                <Avatar.Image src="https://i.ibb.co/Y7XN13WQ/Screenshot-2022-08-23-at-11-25-52-PM.png" />
                            </Avatar.Root>
                            <Box>
                                <HStack spacing={2} mb={1}>
                                    <Text fontWeight="semibold" fontSize="md" color="gray.800">Saiful Islam</Text>
                                    <Badge colorScheme="blue" fontSize="xs" px={2} py={0.5} borderRadius="md">
                                        Admin
                                    </Badge>
                                </HStack>
                                <Text fontSize="sm" color="gray.600">isaiful.islam508@gmail.com</Text>
                            </Box>
                            
                        </HStack>
                        <Button variant="outline" size="sm" fontSize="xs">
                                View WordPress Profile
                            </Button>
                    </Flex>
                </Box>
            </Box>

        </Box>
    )
}

export default Profile
