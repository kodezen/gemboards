import React, { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { Flex } from '@chakra-ui/react';
import { Formik } from 'formik';
// import useLocationQuery from '@Hooks/useLocationQuery';
import LeftBar from './LeftBar';
import Notifications from './Tabs/Notifications';
import MySettings from './Tabs/MySettings';
import Permission from './Tabs/Permission';
import UsersRole from './Tabs/UsersRole';
import { useLocation } from 'react-router-dom';

const Settings = () => {
    const locationQuery = useLocation();
    const tab = locationQuery.search.match(/[?&]tab=([^&]+)/)[1] || 'my-settings';

    const onSubmit = (values, action) => {

    }

    return (
        <>
            <Flex width="100%" direction={{ base: "column", sm: "column", md: "column", lg: "row" }} alignItems="start" justifyContent="space-between" gap="24px">
                <LeftBar />
                <Formik
                    enableReinitialize={true}
                    initialValues={{}}
                    onSubmit={onSubmit}
                >
                    {() => (
                        <>
                            {tab === 'my-settings' && <MySettings/>}
                            {tab === 'users-role' && <UsersRole/>}
                            {tab === 'permission' && <Permission/>}
                            {tab === 'notification' && <Notifications/>}
                        </>
                    )}
                </Formik>
            </Flex>
        </>
    );
};

export default Settings;
