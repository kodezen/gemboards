import React, { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { Outlet, useLocation } from 'react-router-dom';
import { Box, Flex } from '@chakra-ui/react';
import Notification from '@ZBComponents/Notification';
import ZBSidebar from '@ZBComponents/Sidebar';
import TopBar from '@ZBComponents/TobBar';
import ProjectBreadcrumbs from '@ZBComponents/ProjectsManagement/ProjectBreadcrumbs';
import { current_user_id } from '@ZBUtils/helper';
import { fetchMenus } from '@ZBRedux/slices/menuSlice/menuSlice';
import { useDispatch } from 'react-redux';

const Frontend = () => {
    const [toggleOpen, setToggleOpen] = useState(() => {
        const sideBarToggle = localStorage.getItem("ZBSBOpen");
        return sideBarToggle ? JSON.parse(sideBarToggle) : true;
    });
    // todo: if needed will use it.
    const location = useLocation();
    const dispatch = useDispatch()
    // const hideSideBar = location.pathname === "/login/" || location.pathname === "/login"
    const hideProjectBreadcrumbs = location.pathname === "/settings/" || location.pathname === "/settings" || location.pathname === "/" || location.pathname === "/profile/" || location.pathname === "/profile";

    useEffect(() => (
        localStorage.setItem("ZBSBOpen", JSON.stringify(toggleOpen))
    ), [toggleOpen]);

    useEffect(() => {
        if (current_user_id !== "0" || current_user_id) {
            dispatch(fetchMenus());
        }
    }, []);

    return (
        <>
            <TopBar setToggleOpen={setToggleOpen} toggleOpen={toggleOpen} />

            <Flex height="calc(100vh - 55px)" overflow="hidden">
                <ZBSidebar toggleOpen={toggleOpen} setToggleOpen={setToggleOpen} />

                <Box flex="1" bg="#fff" overflowX="hidden" overflowY="auto" height="calc(100vh - 55px)">
                    {!hideProjectBreadcrumbs && <ProjectBreadcrumbs />}
                    <Outlet />
                </Box>
            </Flex>

            {/* <Notification /> */}
        </>
    );
};

export default Frontend;
