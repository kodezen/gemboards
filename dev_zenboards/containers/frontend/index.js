import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex,} from '@chakra-ui/react';
import { Routes, Route} from 'react-router-dom';

import ZbSidebar from '@ZComponents/Sidebar';
import TaskPage from './pages/TaskPage';
import BoardPage from './pages/BoardPage';


const Frontend = () => {

    return (
        <Flex height="100vh" overflow="hidden">
            <Box width="260px" borderRight="1px solid #E2E8F0" bg="white">
                <ZbSidebar />
            </Box>
            <Box flex="1" p={6} bg="gray.50" overflowY="auto">
                <Routes>
                    <Route path="/boards" element={<BoardPage />} />
                    <Route path="/tasks" element={<TaskPage />} />
                </Routes>
            </Box>
        </Flex>
    );
};

export default Frontend;