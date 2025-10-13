import React, { useState } from 'react';
import { Box, Flex } from '@chakra-ui/react';
import ZBSidebar from '@ZComponents/Sidebar';
import Topbar from '@ZComponents/TobBar';
import { useEffect } from 'react';

const Layout = ({ children }) => {
    const [toggleOpen, setToggleOpen] = useState(() => {
        const sideBarToggle = localStorage.getItem("ZBSBOpen");
        return sideBarToggle ? JSON.parse(sideBarToggle) : true;
    });

    useEffect(() => (
        localStorage.setItem("ZBSBOpen", JSON.stringify(toggleOpen))
    ), [toggleOpen]);

    return (
        <>
            <Topbar setToggleOpen={setToggleOpen} toggleOpen={toggleOpen} />

            <Flex height="calc(100vh - 66px)" overflow="hidden">
                <ZBSidebar toggleOpen={toggleOpen} />

                <Box flex="1" bg="#fff" overflowX="auto">
                    {children}
                </Box>
            </Flex>
        </>
    );
};

export default Layout;
