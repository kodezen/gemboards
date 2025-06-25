import { Box, Flex } from '@chakra-ui/react';
import ZbSidebar from '@ZComponents/Sidebar';
import Topbar from '@ZComponents/TobBar';
import React, { useState } from 'react';

const Layout = ({children}) => {
    const [toggleOpen, setToggleOpen] = useState(true);
    return (
        <>
            <Topbar setToggleOpen={setToggleOpen} toggleOpen={toggleOpen}/>
            <Flex height="100vh" overflow="hidden">
                <Box width={toggleOpen ? '64' : '14'} borderRight="1px solid #E2E8F0" bg="white">
                    <ZbSidebar toggleOpen={toggleOpen}/>
                </Box>
                <Box flex="1" p={6} bg="gray.50" overflowX="auto">
                    {children}
                </Box>
            </Flex>
        </>
    );
};

export default Layout;