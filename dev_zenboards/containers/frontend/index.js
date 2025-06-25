import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, } from '@chakra-ui/react';
import { Outlet } from 'react-router-dom';
import ZbSidebar from '@ZComponents/Sidebar';
import Notification from '@ZComponents/Notification';
import TopBar from '@ZComponents/TobBar';

const Frontend = () => {
    return (
        <>
            <TopBar />
            <Flex height="100vh" overflow="hidden">
                <Box width="260px" borderRight="1px solid #E2E8F0" bg="white">
                    <ZbSidebar />
                </Box>
                <Box flex="1" p={6} bg="gray.50" overflowX="auto">
                    <Outlet />
                </Box>
                <Notification />
            </Flex>
        </>
    );
};

export default Frontend;