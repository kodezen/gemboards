import { Box, Flex,} from '@chakra-ui/react';
import ZbSidebar from '@ZComponents/Sidebar';
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import BoardPage from '@ZContainers/BoardPage';
import { __ } from '@wordpress/i18n';


const Frontend = () => {

    return (
        <Flex height="100vh" overflow="hidden">
            <Box width="260px" borderRight="1px solid #E2E8F0" bg="white">
                <ZbSidebar />
            </Box>
            <Box flex="1" p={6} bg="gray.50" overflowY="auto">
                <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>{__('Welcome to the Board Page', 'zenboards')}</h1>
                <Routes>
                    <Route path="/board-page" element={<BoardPage />} />
                </Routes>
            </Box>
        </Flex>
    );
};

export default Frontend;