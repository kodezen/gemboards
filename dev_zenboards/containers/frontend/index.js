import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, } from '@chakra-ui/react';
import { Outlet } from 'react-router-dom';
import ZbSidebar from '@ZComponents/Sidebar';
import Notification from '@ZComponents/Notification';
import TopBar from '@ZComponents/TobBar';
import { Box,  Flex, } from '@chakra-ui/react';
import { Outlet, useLocation } from 'react-router-dom';
import ZbSidebar from '@ZComponents/Sidebar';
import Notification from '@ZComponents/Notification';
import Dashboard from './pages/Dashboard';


const Frontend = () => {
    const location = useLocation();

    return (
        <Flex height="100vh" overflow="hidden">
            <Box width="260px" borderRight="1px solid #E2E8F0" bg="white">
                <ZbSidebar />
            </Box>
            <Box flex="1" p={6} bg="gray.50" overflowX="auto">
                {location.pathname === '/' && <Dashboard/>}
                <Outlet />
            </Box>
            <Notification/>
        </Flex>
    );
};

export default Frontend;