import { useState } from 'react'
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
    MenuItem,
    Menu,
} from '@chakra-ui/react';
import TasksTab from './TasksTab';

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
);



const sidebarMenus = [
    {
        label: "Tasks",
        value: 'tasks',
        icon: CalendarIcon,
    },
    {
        label: "Activities",
        value: "activities",
        icon: CalendarIcon,
    },
    {
        label: "Preferences",
        value: "preferences",
        icon: CalendarIcon,
    },
]

const Profile = () => {
    const [activeSection, setActiveSection] = useState('task');

    return (
        <Box minHeight="100vh" mx="auto" maxWidth="1072px">
            {/* Profile Header */}
            <Box bg="gray.50">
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
                                        <Badge bg="#DFD8FD" fontSize="xs" px={2} py={0.5} borderRadius="sm">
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
            {/* Menu and sidebar */}
            <Box maxW="100%">
                <Flex mt={6} gap={6}>
                    <Box w="300px" bg="white" borderRadius="lg" p={6} h="fit-content" shadow="sm">
                        <Box>
                            <Text fontSize="sm" fontWeight="medium" color="gray.500" mb={3}>Menu</Text>
                            <VStack spacing={1} align="stretch">
                                <Menu.Root>
                                    {sidebarMenus.map((menu) => (
                                        <Flex
                                            key={menu.value}
                                            align="center"
                                        >
                                            {menu.icon && <menu.icon />}
                                            <Menu.Item
                                                cursor="pointer"
                                                isActive={activeSection === menu.value}
                                                onClick={() => setActiveSection(menu.value)}
                                            >
                                                {menu.label}
                                            </Menu.Item>
                                        </Flex>
                                    ))}
                                </Menu.Root>
                            </VStack>
                        </Box>
                    </Box>
                    <Box flex={1} bg="white" borderRadius="lg" p={6} shadow="sm">
                        {
                            activeSection === 'tasks' && (
                                <TasksTab />
                            )

                        }
                        {
                            activeSection === 'preferences' && (
                                'No recent preferences'
                            )

                        }
                        {activeSection === 'activities' && (
                            <Box>
                                <Heading size="md" mb={4} color="gray.800">Activities</Heading>
                                <Text color="gray.500">No recent activities</Text>
                            </Box>
                        )}
                    </Box>
                </Flex>
            </Box>
        </Box>
    )
}

export default Profile
