import React, { useState } from 'react';
import { Box, Flex } from '@chakra-ui/react';
import ZbSidebar from '@ZComponents/Sidebar';
import Topbar from '@ZComponents/TobBar';

const Layout = ({ children }) => {
    const [toggleOpen, setToggleOpen] = useState(true);
    return (
        <>
            <Topbar setToggleOpen={setToggleOpen} toggleOpen={toggleOpen} />

            <Flex height="calc(100vh - 66px)" overflow="hidden">
                <ZbSidebar toggleOpen={toggleOpen} />

                <Box flex="1" bg="#fff" overflowX="auto">
                    {children}
                </Box>
            </Flex>
        </>
    );
};

export default Layout;
