import React, { useState, useEffect } from 'react';
import { Box, Flex } from '@chakra-ui/react';
import ZBSidebar from '@ZComponents/Sidebar';
import Topbar from '@ZComponents/TobBar';

const Layout = ({ children }) => {
    const [toggleOpen, setToggleOpen] = useState(() => {
        const sideBarToggle = localStorage.getItem("ZBSBOpen");
        return sideBarToggle ? JSON.parse(sideBarToggle) : true;
    });
    // todo: if needed will use it.
    // const location = useLocation();
    // const hideSideBar = location.pathname === "/login/" || location.pathname === "/login"

    useEffect(() => (
        localStorage.setItem("ZBSBOpen", JSON.stringify(toggleOpen))
    ), [toggleOpen]);

    return (
        <>
            <Topbar setToggleOpen={setToggleOpen} toggleOpen={toggleOpen} />

            <Flex height="calc(100vh - 66px)" overflow="hidden">
                <ZBSidebar toggleOpen={toggleOpen} />

                <Box flex="1" bg="#fff" overflowX="hidden">
                    {children}
                </Box>
            </Flex>
        </>
    );
};

export default Layout;
