import React, { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { Outlet } from 'react-router-dom';
import { Box, Flex } from '@chakra-ui/react';
import Notification from '@ZBComponents/Notification';
import ZBSidebar from '@ZBComponents/Sidebar';
import Topbar from '@ZBComponents/TobBar';

const Frontend = () => {
    const [toggleOpen, setToggleOpen] = useState(() => {
        const sideBarToggle = localStorage.getItem("ZBSBOpen");
        return sideBarToggle ? JSON.parse(sideBarToggle) : true;
    });
    // todo: if needed will use it.
    // const location = useLocation();
    // const hideSideBar = location.pathname === "/login/" || location.pathname === "/login"

    useEffect(() => (
        localStorage.setItem("ZBSBOpen", JSON.stringify(toggleOpen))
    ), [toggleOpen]);

    const isListTab = localStorage.getItem("zenboard-board-type-view") === "List";

    return (
        <>
            <Topbar setToggleOpen={setToggleOpen} toggleOpen={toggleOpen} />

            <Flex height="calc(100vh - 66px)" overflow={"hidden"}>
                <ZBSidebar toggleOpen={toggleOpen} />

                <Box flex="1" bg="#fff" overflow="hidden">
                    <Outlet />
                </Box>
            </Flex>

            <Notification />
        </>
    );
};

export default Frontend;
