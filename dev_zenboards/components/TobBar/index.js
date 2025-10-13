import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import {
    Box,
    Flex,
    HStack,
    Text,
    Input,
    Menu,
    Container,
    Image,
    Portal,
    Avatar
} from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { getUser } from '@ZRedux/slices/userSlice/userSlice';
import CustomSearchShow from './CustomSearchShow';
import { useLocation, useNavigate } from 'react-router-dom';
import { current_user_id, makeRequest, site_url } from '@ZUtils/helper';
//icons
import { IoIosMenu, IoIosArrowDown, IoMdNotificationsOutline  } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { IoSettingsOutline } from "react-icons/io5";
import { getProfileSettings } from '@ZRedux/slices/settingSlice/settingSlice';
import { MdLogout } from 'react-icons/md';

const Topbar = ({ onMenuToggle, setToggleOpen, toggleOpen }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const profileSettings = useSelector((state) => state.settings.profileSettings);
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const shouldShowSearchable = /^\/boards\/\S+$/.test(location.pathname);
    ;
    useEffect(() => {
        if (searchQuery && shouldShowSearchable) {
            setIsOpen(true);
            setLoading(true);
            dispatch(getUser({ email: searchQuery })).finally(() => setLoading(false));
        }
    }, [searchQuery])

	useEffect(() => {
		dispatch(getProfileSettings());
	}, []);

    return (
        <Box bg={'white'} borderBottom={'1px solid #e1dede'} position="sticky" top="0" zIndex="50"  >
            <Container maxW="full">
                <Flex justify="space-between" align="center" h="16">
                    <HStack spacing="4">
                        <Box width={'16px'} height={'16px'} cursor={'pointer'} onClick={() => setToggleOpen(!toggleOpen)}>
                            <IoIosMenu />
                        </Box>
                        <HStack spacing="3">
                            <Box>
                              {/* Here will be zenboards logo */}
                            </Box>

                        </HStack>
                    </HStack>

                    {/* Center - Search */}
                    <Box
                        flex="1"
                        maxW="2xl"
                        mx="8"
                        border="1px solid"
                        borderColor="gray.200"
                        display="flex"
                        alignItems="center"
                        maxWidth="fit-content"
                        borderRadius="md"
                    >
                        <Box ml={3}>
                            <CiSearch />
                        </Box>
                        <Input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search..."
                            bg="white"
                            border="none"
                            _focus={{
                                outline: "none",
                            }}
                            width="360px"
                        />
                    </Box>

                    {/* Right side - Notifications and Profile */}
                    <HStack gap={'12px'}>
                        <Menu.Root cursor="pointer">
                            <Menu.Trigger asChild>
                                <Box display={'flex'} gap={'6px'} alignItems={'center'}
                                    borderRadius={'full'}
                                    background={'#F6F7F8'}
                                >
                                    <Box
                                        borderRadius="full"
                                        overflow="hidden"
                                        borderWidth="4px"
                                        borderColor="gray.300"
                                        marginLeft={'5px'}
                                    >
                                        <Avatar.Root size="xs">
                                            <Avatar.Fallback name="Jhon Wick" />
                                            <Avatar.Image src={profileSettings?.avatar?.url} />
                                        </Avatar.Root>
                                    </Box>
                                    <Box width={'16px'} height={'16px'} marginRight={'12px'}>
                                        {/* <DownArrowIcon /> */}
                                        <IoIosArrowDown />
                                    </Box>
                                </Box>
                            </Menu.Trigger>
                            <Portal>
                                <Menu.Positioner>
                                    <Menu.Content
                                        borderWidth="1px"
                                        borderRadius="lg"
                                        borderColor="gray.200"
                                        bg="white"
                                        boxShadow="sm"
                                        width={'177px'}>
                                        <Menu.Item
                                            onClick={() => navigate(`/profile`)}
                                            value="profile">
                                            <Avatar.Root width="1.2rem" height="1.2rem">
                                                <Avatar.Fallback name="Jhon Wick" fontSize="10px" />
                                                <Avatar.Image src={profileSettings?.avatar?.url} />
                                            </Avatar.Root>
                                            {__("Profile", 'zenboards')}
                                        </Menu.Item>
                                        <Menu.Item value="settings">
                                            <IoSettingsOutline />
                                            {__("Settings", "zenboards")}
                                        </Menu.Item>
                                        <Menu.Item value="logout" onClick={() => {
                                            makeRequest(`user_logout`).then(() => {
                                                window.location.href = site_url + "/workspace/login"
                                            })
                                        }}>
                                            <MdLogout />
                                            {__("Logout", "zenboards")}
                                        </Menu.Item>
                                    </Menu.Content>
                                </Menu.Positioner>
                            </Portal>
                        </Menu.Root>

                        <Box
                            display="flex"
                            height="36px"
                            minWidth="36px"
                            padding="4px"
                            justifyContent="center"
                            alignItems="center"
                            gap="4px"
                            borderRadius="4px"
                            overflow="hidden"
                            borderWidth="1px"
                            borderColor="gray.300"
                            cursor="pointer"
                            >
                            <IoMdNotificationsOutline />
                        </Box>
                    </HStack>
                </Flex>
            </Container>

            {isOpen && shouldShowSearchable && <CustomSearchShow setIsOpen={setIsOpen} loading={loading} />}
        </Box>
    );
};

export default Topbar;
