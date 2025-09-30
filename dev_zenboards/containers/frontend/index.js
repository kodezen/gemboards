import React from 'react';
import { __ } from '@wordpress/i18n';
import { Outlet, useLocation } from 'react-router-dom';
import Notification from '@ZComponents/Notification';
import Layout from './layout';

const Frontend = () => {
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
