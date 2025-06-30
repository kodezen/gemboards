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
    Menu,
} from '@chakra-ui/react';
import Tasks from './TasksMenu';
import { sidebarMenus } from './helper';
import Preferences from './PreferencesMenu';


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
            <Box
            width="100%"
            >
                <Flex mt={6} gap={6}>
                    <Box w="30%" bg="white" borderRadius="lg" p={6} h="fit-content" shadow="sm">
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
                    <Box width="70%">
                        {activeSection === 'tasks' &&  <Tasks/>}
                        {activeSection === 'preferences' && <Preferences/>}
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
