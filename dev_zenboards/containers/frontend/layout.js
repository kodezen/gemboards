import { Box, Flex } from '@chakra-ui/react';
import ZbSidebar from '@ZComponents/Sidebar';
import Topbar from '@ZComponents/TobBar';
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

const Layout = ({children}) => {
    const [toggleOpen, setToggleOpen] = useState(true);
     const location = useLocation();
     const hideSideBar = location.pathname === "/login/" || location.pathname === "/login"

    return (
        <>
        <Box display={hideSideBar ? 'none' : 'block'}>
            <Topbar setToggleOpen={setToggleOpen} toggleOpen={toggleOpen}/>
        </Box>
            

            <Flex height="calc(100vh - 66px)" overflow="hidden">
                <Box width={toggleOpen ? '64' : '14'} borderRight="1px solid gray.300" borderRadius="4px"  bg="white"
                display={hideSideBar ? 'none' : 'block'}>
                    <ZbSidebar toggleOpen={toggleOpen}/>
                </Box>
                <Box flex="1" bg="#fff" overflowX="auto">
                    {children}
                </Box>
            </Flex>
        </>
    );
};

export default Layout;
