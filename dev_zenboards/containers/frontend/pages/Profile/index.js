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
    Icon,
} from '@chakra-ui/react';
import TasksTab from './TasksTab';

const SettingsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09c.7 0 1.3-.4 1.51-1a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09A1.65 1.65 0 0 0 9 3.09V3a2 2 0 0 1 4 0v.09c0 .7.4 1.3 1 1.51a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09c0 .7.4 1.3 1 1.51a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
)




const sidebarMenus = [
    {
        label: "Tasks",
        value: 'tasks',
        icon: SettingsIcon,
    },
    {
        label: "Activities",
        value: "activities",
        icon: SettingsIcon,
    },
    {
        label: "Preferences",
        value: "preferences",
        icon: SettingsIcon,
    },
]

const Profile = () => {
    const [activeSection, setActiveSection] = useState('tasks');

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
                                            <Menu.Item
                                                cursor="pointer"
                                                _hover={{ bg: "gray.100" }}
                                                isActive={activeSection === menu.value}
                                                onClick={() => setActiveSection(menu.value)}
                                            >
                                                {menu.icon && <menu.icon />}
                                                {menu.label}
                                            </Menu.Item>
                                        </Flex>
                                    ))}
                                </Menu.Root>
                            </VStack>
                        </Box>
                    </Box>
                    <Box >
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
