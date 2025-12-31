import React, { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { Outlet, useLocation } from 'react-router-dom';
import { Box, Flex } from '@chakra-ui/react';
import ZBSidebar from '@GemBoardsComponents/Sidebar';
import TopBar from '@GemBoardsComponents/TobBar';
import ProjectBreadcrumbs from '@GemBoardsComponents/ProjectsManagement/ProjectBreadcrumbs';
import { current_user_id } from '@GemBoardsUtils/helper';
import { fetchMenusLoading } from '@GemBoardsRedux/slices/menuSlice/menuSlice';
import { useDispatch } from 'react-redux';

const Frontend = () => {
    const [toggleOpen, setToggleOpen] = useState(() => {
        const sideBarToggle = localStorage.getItem("gemboardsSbOpen");
        return sideBarToggle ? JSON.parse(sideBarToggle) : true;
    });
    // todo: if needed will use it.
    const location = useLocation();
    const dispatch = useDispatch()
    // const hideSideBar = location.pathname === "/login/" || location.pathname === "/login"
    const hideProjectBreadcrumbs = location.pathname === "/settings/" || location.pathname === "/settings" || location.pathname === "/" || location.pathname === "/profile/" || location.pathname === "/profile";

    useEffect(() => (
        localStorage.setItem("gemboardsSbOpen", JSON.stringify(toggleOpen))
    ), [toggleOpen]);

    useEffect(() => {
        if (current_user_id !== "0" || current_user_id) {
            dispatch(fetchMenusLoading());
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
        </>
    );
};

export default Frontend;
