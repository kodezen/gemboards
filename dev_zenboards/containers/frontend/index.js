import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box,  Flex, } from '@chakra-ui/react';
import { Outlet, useLocation } from 'react-router-dom';
import Notification from '@ZComponents/Notification';
import Layout from './layout';


const Frontend = () => {
    const location = useLocation();

    return (
        <>
            <Layout>
                <Outlet />
            </Layout>
            <Notification/>
        </>
    );
};

export default Frontend;