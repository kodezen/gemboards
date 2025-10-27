import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, HStack, Input, Menu, Image, Portal, Avatar, Button } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { getUser } from '@ZBRedux/slices/userSlice/userSlice';
import CustomSearchShow from './CustomSearchShow';
import { useLocation, useNavigate } from 'react-router-dom';
import { current_user_id, makeRequest, site_url, plugin_root_url } from '@ZBUtils/helper';
import { getProfileSettings } from '@ZBRedux/slices/settingSlice/settingSlice';
//icons
import { IoIosArrowDown, IoMdNotificationsOutline } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { IoSettingsOutline } from "react-icons/io5";
import { MdLogout } from 'react-icons/md';
import { GoSidebarCollapse, GoSidebarExpand } from 'react-icons/go';
import UserNotification from '@ZBComponents/UserNotification';

const TopBar = ({ setToggleOpen, toggleOpen }) => {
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
            if(current_user_id === "0" || !current_user_id) return;
            setIsOpen(true);
            setLoading(true);
            dispatch(getUser({ email: searchQuery })).finally(() => setLoading(false));
        }
    }, [searchQuery])

    useEffect(() => {
        dispatch(getProfileSettings());
    }, []);

    return (
        <>
            <Flex justify="space-between" align="center" borderBottom="1px solid var(--zenboards-border-color)" padding=" 0 16px 0 0">
                <Flex justifyContent={toggleOpen ? "space-between" : "center"} alignItems="center" padding="16px" width={toggleOpen ? "264px" : "64px"} borderRight="1px solid var(--zenboards-border-color)">
                    {toggleOpen && <Image src={plugin_root_url + "/assets/images/logo.svg"} />}
                    <Button p={0} minW="auto" height="auto" variant="plain" onClick={() => setToggleOpen(!toggleOpen)}>
                        {toggleOpen ? <GoSidebarCollapse /> : <GoSidebarExpand />}
                    </Button>
                </Flex>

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
                            <Box display={'flex'} gap={'8px'} alignItems={'center'}
                                borderRadius={'full'}
                                background={'#F6F7F8'}
                                padding={'6px'}
                            >
                                <Avatar.Root size="xs">
                                    <Avatar.Fallback name="Jhon Wick" />
                                    <Avatar.Image src={profileSettings?.avatar?.url} />
                                </Avatar.Root>

                                <IoIosArrowDown />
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
                                    width={'177px'}
                                >
                                    <Menu.Item
                                        onClick={() => navigate(`/profile`)}
                                        value="profile">
                                        <Avatar.Root width="1.2rem" height="1.2rem">
                                            <Avatar.Fallback name="Jhon Wick" fontSize="10px" />
                                            <Avatar.Image src={profileSettings?.avatar?.url} />
                                        </Avatar.Root>
                                        {__("Profile", 'zenboards')}
                                    </Menu.Item>
                                    <Menu.Item value="settings" onClick={() => navigate(`settings?tab=my-settings`)}>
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

                    {/* <Button
                        height="auto"
                        minWidth="auto"
                        padding="4px"
                        variant="plain"
                        border="1px solid var(--zenboards-border-color)"
                        borderRadius="4px"
                    >
                        <IoMdNotificationsOutline />
                    </Button> */}
                    <UserNotification />
                </HStack>
            </Flex>

            {isOpen && shouldShowSearchable && <CustomSearchShow setIsOpen={setIsOpen} loading={loading} />}
        </>
    );
};

export default TopBar;
