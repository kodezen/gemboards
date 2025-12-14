import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Box, Button, CloseButton, Drawer, Flex, Icon, Portal, Text, VStack, } from '@chakra-ui/react';
import { IoArrowBack, IoMenu } from 'react-icons/io5';
import { LuPuzzle, LuSettings2 } from 'react-icons/lu';
import { RiUserSettingsLine } from 'react-icons/ri';
import { FiUsers } from 'react-icons/fi';
import { IoMdNotificationsOutline } from 'react-icons/io';
import { FaRegTrashAlt } from "react-icons/fa";
import ZBDrawer from '@ZBComponents/Chakra/ZBDrawer';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { current_user_can } from '@ZBUtils/helper';

const LeftBar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const isUserManageEverything = current_user_can?.manage_options;

    const mainMenu = isUserManageEverything
        ? [
            { label: __("Zenboard Settings", "zenboards"), icon: LuSettings2, key: "boards-settings" },
            { label: __("My settings", "zenboards"), icon: LuSettings2, key: "my-settings" },
            { label: __("Users role", "zenboards"), icon: FiUsers, key: "users-role" },
            { label: __("Permission", "zenboards"), icon: RiUserSettingsLine, key: "permission" },
            { label: __("Notifications", "zenboards"), icon: IoMdNotificationsOutline, key: "notification" },
        ]
        : [
            { label: __("My settings", "zenboards"), icon: LuSettings2, key: "my-settings" },
        ];

    const other = [
        // { label: __("Trash", "zenboards"), icon: <FaRegTrashAlt />, key: "trash" },
        // { label: __("Add-ons", "zenboards"), icon: <LuPuzzle />, key: "add-ons" },
    ];

    const [isOpenSettings, setIsOpenSettings] = useState(false);

    const menuBtns = (menu) => {
        const currentTab = new URLSearchParams(location.search).get('tab') || 'boards-settings';

        return (
            <>
                {menu && menu.map((btn, index) => {
                    const isActive = currentTab === btn.key;
                    const IconComponent = btn?.icon;

                    return (
                        <Button
                            key={index}
                            justifyContent="space-between"
                            size="md"
                            width="100%"
                            padding="4px 8px"
                            color={isActive ? "var(--zenboards-primary-color)" : "#586774"}
                            bg={isActive ? "var(--zenboards-primary-light)" : "#FFF"}
                            _hover={{ bg: "var(--zenboards-primary-light)", color: "var(--zenboards-primary-color)" }}
                            onClick={() => navigate(`/settings?tab=${btn.key}`)}
                        >
                            <Flex gap={2}>
                                {IconComponent && <IconComponent />}
                                {btn?.label}
                            </Flex>
                            {isActive && <Icon as={MdOutlineKeyboardArrowRight} size="md" />}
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
                borderRight="1px solid var(--zenboards-border-color)"
                height="100vh"
                borderRadius="4px"
                display={{ base: "none", sm: "none", md: "none", lg: "flex" }}
                flexDirection={"column"}
                position="sticky" top="0" left="0"
            >
                <Link to='/'>
                    <Text as="span" fontWeight="semibold" fontSize="md" display="flex" alignItems="center" gap="6px" borderBottomWidth="1px" p="32px 16px 24px 16px"><IoArrowBack /> {__("Back to home", "zenboards")}</Text>
                </Link>

                <Flex gap={0} direction={"column"} justifyContent={"flex-start"} alignItems="flex-start" padding="20px 16px 4px 16px">
                    <Text fontWeight="500" fontSize="12px" lineHeight="16px" color="#868C98" p={1}>{__("Menu", "zenboards")}</Text>
                    <VStack width="100%">
                        {menuBtns(mainMenu)}
                    </VStack>
                </Flex>

                {/* <VStack gap={0} direction={"column"} justifyContent={"flex-start"} alignItems="flex-start" padding="0px 16px 4px 16px">
                    <Text fontWeight="500" fontSize="12px" lineHeight="16px" color="#868C98" p={1}>{__("Other", "zenboards")}</Text>
                    <VStack width="100%">
                        {menuBtns(other)}
                    </VStack>
                </VStack> */}
            </Box>

            {/* small & medium devices */}
            <Box bg="#FFF" width="100%" padding="16px 20px" display={{ base: "flex", sm: "flex", md: "flex", lg: "none" }} flexDirection={"column"} gap={"12px"}>
                <Flex display="flex" width="100%" justifyContent="space-between" alignItems="center">
                    <Link to='/'>
                        <Text fontWeight="semibold" fontSize="md" display="flex" alignItems="center" gap="6px"><IoArrowBack /> {__("Back to home", "zenboards")}</Text>
                    </Link>

                    <Button variant="outline" size="sm" onClick={() => setIsOpenSettings(true)}>
                        <IoMenu />
                    </Button>
                </Flex>

                <ZBDrawer
                    title={<Text fontWeight="semibold" fontSize="md">{__("Select Options", "zenboards")}</Text>}
                    open={isOpenSettings}
                    close={() => setIsOpenSettings(!isOpenSettings)}
                    resize={false}
                    placement="start"
                    size="xs"
                >
                    <VStack spacing={6} display={"flex"} flexDirection={"column"} justifyContent={"flex-start"} alignItems="flex-start">
                        <Text fontWeight="normal" fontSize="xs" color="gray.400">{__("Menu", "zenboards")}</Text>
                        <VStack width="100%">
                            {menuBtns(mainMenu)}
                        </VStack>
                    </VStack>

                    {/* <VStack spacing={6} display={"flex"} flexDirection={"column"} justifyContent={"flex-start"} alignItems="flex-start">
                        <Text fontWeight="normal" fontSize="xs" color="gray.400">{__("Other", "zenboards")}</Text>
                        <VStack width="100%">
                            {menuBtns(other)}
                        </VStack>
                    </VStack> */}
                </ZBDrawer>
            </Box>
        </>
    );
};

export default LeftBar;