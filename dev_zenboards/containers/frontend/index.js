import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex,} from '@chakra-ui/react';
import { Routes, Route} from 'react-router-dom';
import ZbSidebar from '@ZComponents/Sidebar';
import TaskPage from './pages/TaskPage';
import Topbar from '@ZComponents/TobBar';


const Frontend = () => {

    return (
        <>
            <Topbar />
       
        <Flex height="100vh" overflow="hidden">
           
            <Box width="260px" borderRight="1px solid #E2E8F0" bg="white">
                <ZbSidebar />
            </Box>
            <Box flex="1" p={6} bg="gray.50" overflowY="auto">
                <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>{__('Welcome to the Board Page', 'zenboards')}</h1>
                <Routes>
                    <Route path="/board-page" element={<TaskPage />} />
                </Routes>
            </Box>
        </Flex>
         </>
    );
};

export default Frontend;