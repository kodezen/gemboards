import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, HStack, Menu, Image, Portal, Avatar, Button, Icon } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { getUser } from '@GemBoardsRedux/slices/userSlice/userSlice';
import CustomSearchShow from './CustomSearchShow';
import { useLocation, useNavigate } from 'react-router-dom';
import { current_user_id, makeRequest, site_url, plugin_root_url } from '@GemBoardsUtils/helper';
import { getProfileSettings } from '@GemBoardsRedux/slices/settingSlice/settingSlice';
import UserNotification from '@GemBoardsComponents/UserNotification';
import GemBoardsTooltip from '@GemBoardsComponents/GemBoardsTooltip';
//icons
import { IoSettingsOutline } from "react-icons/io5";
import { MdLogout } from 'react-icons/md';
import { RiArrowDownSLine } from 'react-icons/ri';
import { TbLayoutSidebarLeftExpand, TbLayoutSidebarRightExpand } from 'react-icons/tb';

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
            if (current_user_id === "0" || !current_user_id) return;
            setIsOpen(true);
            setLoading(true);
            dispatch(getUser({ email: searchQuery })).finally(() => setLoading(false));
        }
    }, [searchQuery])

    useEffect(() => {
        if (!profileSettings) {
            dispatch(getProfileSettings());
        }
    }, []);

    return (
        <>
            <Flex justify="space-between" align="center" borderBottom="1px solid var(--gemboards-border-color)" padding="9px 16px">
                {!toggleOpen &&
                    <Flex alignItems="center" gap={4}>
                        <Image src={plugin_root_url + "/assets/images/logo.svg"} width="24px" />
                        <GemBoardsTooltip content={__("Open sidebar", 'gemboards')} delay={0} showDelay={0} position="bottom-left" suffix="topbar">
                            <Button p={0} minW="auto" height="auto" variant="plain" onClick={() => setToggleOpen(!toggleOpen)}>
                                {toggleOpen ? <TbLayoutSidebarRightExpand /> : <TbLayoutSidebarLeftExpand />}
                            </Button>
                        </GemBoardsTooltip>
                    </Flex>
                }

                {/* Center - Search */}
                {/* <Box
                    border="1px solid var(--gemboards-border-color)"
                    display="flex"
                    alignItems="center"
                    borderRadius="4px"
                >
                    <Icon as={CiSearch} ml={3} />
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
                        height="36px"
                    />
                </Box> */}

                {/* Right side - Notifications and Profile */}
                <HStack gap={'12px'} justifyContent="flex-end" width="100%">
                    <Menu.Root>
                        <Menu.Trigger cursor="pointer" asChild>
                            <Box
                                display='flex'
                                gap='8px'
                                alignItems='center'
                                borderRadius='full'
                                background='var(--gemboards-secondary-color)'
                                padding='6px'
                            >
                                <Avatar.Root size="xs" boxSize="24px">
                                    <Avatar.Fallback name={profileSettings?.first_name} />
                                    <Avatar.Image src={profileSettings?.avatar?.url} />
                                </Avatar.Root>

                                <Icon as={RiArrowDownSLine} boxSize="16px" />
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
                                        value="profile"
                                    >
                                        <Avatar.Root boxSize="16px">
                                            <Avatar.Fallback name={profileSettings?.first_name} />
                                            <Avatar.Image src={profileSettings?.avatar?.url} />
                                        </Avatar.Root>
                                        {__("Profile", 'gemboards')}
                                    </Menu.Item>
                                    <Menu.Item value="settings" onClick={() => navigate(`settings?tab=my-settings`)}>
                                        <Icon as={IoSettingsOutline} boxSize="16px" />
                                        {__("Settings", "gemboards")}
                                    </Menu.Item>
                                    <Menu.Item
                                        value="logout"
                                        onClick={() => {
                                            makeRequest(`user_logout`).then(() => {
                                                window.location.href = site_url + "/workspace/login"
                                            })
                                        }}
                                    >
                                        <Icon as={MdLogout} boxSize="16px" />
                                        {__("Logout", "gemboards")}
                                    </Menu.Item>
                                </Menu.Content>
                            </Menu.Positioner>
                        </Portal>
                    </Menu.Root>

                    <UserNotification />
                </HStack>
            </Flex>

            {isOpen && shouldShowSearchable && <CustomSearchShow setIsOpen={setIsOpen} loading={loading} />}
        </>
    );
};

export default TopBar;
