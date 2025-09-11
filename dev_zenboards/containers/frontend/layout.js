import { Box, Flex } from '@chakra-ui/react';
import ZbSidebar from '@ZComponents/Sidebar';
import Topbar from '@ZComponents/TobBar';
import React, { useState } from 'react';

const Layout = ({children}) => {
    const [toggleOpen, setToggleOpen] = useState(true);
    return (
        <>
            <Topbar setToggleOpen={setToggleOpen} toggleOpen={toggleOpen}/>

            <Flex height="calc(100vh - 66px)" overflow="hidden">
                <Box width={toggleOpen ? '64' : '14'} borderRight="1px solid gray.300" borderRadius="4px"  bg="white">
                    <ZbSidebar toggleOpen={toggleOpen}/>
                </Box>
                <Box flex="1" bg="gray.50" overflowX="auto">
                    {children}
                </Box>
            </Flex>
        </>
    );
};

export default Layout;
