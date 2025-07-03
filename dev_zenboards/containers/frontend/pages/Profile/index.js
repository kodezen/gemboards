import { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import {
    Box,
    Flex,
    Text,
    Badge,
    Button,
    VStack,
    HStack,
    Menu,
    Avatar,
} from '@chakra-ui/react';
import Tasks from './TasksMenu';
import { sidebarMenus } from './helper';
import Preferences from './PreferencesMenu';
import Activities from './ActivitiesMenu';
import AvatarGroupList from '@ZComponents/AvatarGroup';
import { useDispatch } from 'react-redux';
import { getDashboardTasks } from '@ZRedux/slices/tasksSlice/tasksSlice';


const Profile = () => {
    const [selectedMenu, setSelectedMenu] = useState('tasks');

    const dispatch = useDispatch();

    const renderMenuSidebars = (menu) => {
        switch (menu) {
            case 'tasks':
                return <Tasks />;
            case 'preferences':
                return <Preferences />;
            case 'activities':
                return <Activities />;
            default:
                return <Tasks />;
        }
    };

    useEffect(()=>{
        dispatch(getDashboardTasks());
    },[])

    return (
        <Box minHeight="100vh" mx="auto" maxWidth="1072px">
            <Box bg="gray.50">
                <Box
                    bg="white"
                    borderBottomWidth={1}
                    borderColor="gray.200"
                >
                    <Box
                        maxWidth="100%"
                        mx="auto"
                        px={6}
                        py={4}>
                        <Flex
                            justifyContent="space-between"
                            alignContent="center">
                            <HStack spacing={4}>
                                <Avatar.Root>
                                    <Avatar.Fallback
                                        name="Saiful Islam"
                                    />
                                    <Avatar.Image
                                        src="https://i.ibb.co/Y7XN13WQ/Screenshot-2022-08-23-at-11-25-52-PM.png"
                                        />
                                </Avatar.Root>
                                <Box>
                                    <HStack
                                        spacing={2}
                                        mb={1}>
                                        <Text
                                            fontWeight="semibold"
                                            fontSize="md"
                                            color="gray.800"
                                        >
                                            {__("Saiful Islam", 'zenboards')}
                                        </Text>
                                        <Badge
                                            bg="#DFD8FD"
                                            fontSize="xs"
                                            px={2}
                                            py={0.5}
                                            borderRadius="sm">
                                            {__("Admin", 'zenboards')}
                                        </Badge>
                                    </HStack>
                                    <Text
                                        fontSize="sm"
                                        color="gray.600"
                                    >
                                        {__("isaiful.islam508@gmail.com", 'zenboards')}
                                    </Text>
                                </Box>

                            </HStack>
                            <Button
                                variant="outline"
                                size="sm"
                                fontSize="xs"
                            >
                                {__(" View WordPress Profile ", 'zenboards')}
                            </Button>
                        </Flex>
                    </Box>
                </Box>
            </Box>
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
                                                bg={selectedMenu === menu.value ? "gray.100" : "transparent"}
                                                isActive={selectedMenu === menu.value}
                                                onClick={() => setSelectedMenu(menu.value)}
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
                        {renderMenuSidebars(selectedMenu)}
                    </Box>
                </Flex>
            </Box>
        </Box>
    )
}

export default Profile
