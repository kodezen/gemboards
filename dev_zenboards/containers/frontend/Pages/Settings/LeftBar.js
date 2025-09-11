import React from 'react';
import { __ } from '@wordpress/i18n';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Box, Button, CloseButton, Drawer, Portal, Text, VStack, } from '@chakra-ui/react';
import { IoArrowBack, IoMenu } from 'react-icons/io5';
import { LuPuzzle, LuSettings2 } from 'react-icons/lu';
import { RiUserSettingsLine } from 'react-icons/ri';
import { FiUsers } from 'react-icons/fi';
import { IoMdNotificationsOutline } from 'react-icons/io';
import { FaRegTrashAlt } from "react-icons/fa";
// import ZCLabel from '@Components/Chakra/Labels/ZCLabel';

const LeftBar = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const mainMenu = [
        { label: __("My settings", "zenboards"), icon: <LuSettings2 />, key: "my-settings" },
        { label: __("Users role", "zenboards"), icon: <FiUsers  />, key: 'users-role' },
        { label: __("Permission", "zenboards"), icon: <RiUserSettingsLine />, key: "permission" },
        { label: __("Notifications", "zenboards"), icon: <IoMdNotificationsOutline />, key: "notification" },
    ];

    const other = [
        { label: __("Trash", "zenboards"), icon: <FaRegTrashAlt />, key: "trash" },
        { label: __("Add-ons", "zenboards"), icon: <LuPuzzle />, key: "add-ons" },
    ];

    const menuBtns = (menu) => {
        const currentTab = new URLSearchParams(location.search).get('tab') || 'my-settings';

        return (
            <>
                {menu && menu.map((btn, index) => {
                    const isActive = currentTab === btn.key;

                    return (
                        <Button
                            key={index}
                            variant="ghost"
                            justifyContent="flex-start"
                            size="md"
                            width="100%"
                            padding="0"
                            paddingLeft="6px"
                            color={isActive ? "var(--zenboards-primary-color)" : "var(--zenboards-text-color)"}
                            bg={isActive ? "var(--zenboards-primary-light)" : "#FFF"}
                            _hover={{ bg: "var(--zenboards-primary-light)", color: "var(--zenboards-primary-color)" }}
                            onClick={() => navigate(`/settings?tab=${btn.key}`)}
                        >
                            {btn?.icon}
                            {btn?.label}
                        </Button>
                    );
                })}
            </>
        );
    };

    return (
        <>
            <Box
                w="250px"
                bg="#FFF"
                p={4}
                borderRight="1px solid var(--zenboards-border-color)"
                height="100vh"
                borderRadius="4px"
                display={{ base: "none", sm: "none", md: "none", lg: "flex" }}
                flexDirection={"column"}
                gap={"12px"}
                position="sticky" top="0" left="0"
            >
                <Link to='/'>
                    <Text fontWeight="semibold" fontSize="md" display="flex" alignItems="center" gap="6px" borderBottomWidth="1px" paddingBottom="16px"><IoArrowBack /> {__("Back to home", "zenboards")}</Text>
                </Link>

                <VStack spacing={6} display={"flex"} flexDirection={"column"} justifyContent={"flex-start"} alignItems="flex-start">
                    {/* <ZCLabel label={__("Menu", "zenboards")} fontWeight="normal" fontSize="xs" color="gray.400" /> */}
                    <Text fontWeight="normal" fontSize="xs" color="gray.400">{__("Menu", "zenboards")}</Text>
                    <VStack width="100%">
                        {menuBtns(mainMenu)}
                    </VStack>
                </VStack>
             
                <VStack spacing={6} display={"flex"} flexDirection={"column"} justifyContent={"flex-start"} alignItems="flex-start">
                    <Text fontWeight="normal" fontSize="xs" color="gray.400">{__("Other", "zenboards")}</Text>
                    <VStack width="100%">
                        {menuBtns(other)}
                    </VStack>
                </VStack>
            </Box>

            <Box bg="#FFF" width="100%" padding="16px 20px" display={{ base: "flex", sm: "flex", md: "flex", lg: "none" }} flexDirection={"column"} gap={"12px"}>
                <Drawer.Root placement="start" size="xs">
                    <Drawer.Trigger display="flex" width="100%" justifyContent="space-between" alignItems="center">
                        <Link to='/'>
                            <Text fontWeight="semibold" fontSize="md" display="flex" alignItems="center" gap="6px"><IoArrowBack /> {__("Back to home", "zenboards")}</Text>
                        </Link>

                        <Button variant="outline" size="sm">
                            <IoMenu />
                        </Button>
                    </Drawer.Trigger>

                    <Portal>
                        <Drawer.Backdrop />
                        <Drawer.Positioner>
                            <Drawer.Content>
                                <Drawer.Header padding={6} borderBottomWidth="1px">
                                    <Text fontWeight="semibold" fontSize="md">{__("Select Options", "zenboards")}</Text>
                                </Drawer.Header>

                                <Drawer.Body pt={6}>
                                    <VStack spacing={6} display={"flex"} flexDirection={"column"} justifyContent={"flex-start"} alignItems="flex-start">
                                        <Text fontWeight="normal" fontSize="xs" color="gray.400">{__("Menu", "zenboards")}</Text>
                                        <VStack width="100%">
                                            {menuBtns(mainMenu)}
                                        </VStack>
                                    </VStack>
                
                                    <VStack spacing={6} display={"flex"} flexDirection={"column"} justifyContent={"flex-start"} alignItems="flex-start">
                                        <Text fontWeight="normal" fontSize="xs" color="gray.400">{__("Other", "zenboards")}</Text>
                                        <VStack width="100%">
                                            {menuBtns(other)}
                                        </VStack>
                                    </VStack>
                                </Drawer.Body>

                                <Drawer.CloseTrigger asChild>
                                    <CloseButton size="sm" top="16px" />
                                </Drawer.CloseTrigger>
                            </Drawer.Content>
                        </Drawer.Positioner>
                    </Portal>
                </Drawer.Root>
            </Box>
        </>
    );
};

export default LeftBar;
