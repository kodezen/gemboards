import { Box, Flex } from '@chakra-ui/react';
import ZbSidebar from '@ZComponents/Sidebar';
import Topbar from '@ZComponents/TobBar';
import React from 'react';

const Layout = ({children}) => {
    return (
        <>
            <Topbar />
            <Flex height="100vh" overflow="hidden">
                <Box width="260px" borderRight="1px solid #E2E8F0" bg="white">
                    <ZbSidebar />
                </Box>
                <Box flex="1" p={6} bg="gray.50" overflowX="auto">
                    {children}
                </Box>
            </Flex>
        </>
    );
};

export default Layout;