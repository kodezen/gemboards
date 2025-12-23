import React, { useEffect } from 'react';
import { Flex } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { Formik } from 'formik';
import LeftBar from './LeftBar';
import Notifications from './Tabs/Notifications.js';
import MySettings from './Tabs/MySettings';
import Permission from './Tabs/Permission';
import UsersRole from './Tabs/UsersRole';
import ZenBoardSettings from './Tabs/ZenBoardSettings';
import { useLocation } from 'react-router-dom';
import { getSettings, updateSettings } from '@ZBRedux/slices/settingSlice/settingSlice';
import { useDispatch, useSelector } from 'react-redux';
import { current_user_can, site_url } from '@ZBUtils/helper';
import SettingsSkeleton from '@ZBComponents/Skeletons/SettingsSkeleton';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';

const Settings = () => {
  const { data: settings, isSettingsFetching } = useSelector((state) => state?.settings);
  const locationQuery = useLocation();
  const dispatch = useDispatch();
  const isUserManageEverything = current_user_can?.manage_options;

  const tabMatch = locationQuery.search.match(/[?&]tab=([^&]+)/);
  const tab = tabMatch ? tabMatch[1] : 'boards-settings';

  useEffect(() => {
    if (isUserManageEverything && (!settings || Object.keys(settings).length === 0)) {
      dispatch(getSettings());
    }
  }, [isUserManageEverything, settings])

  const onSubmit = async (values, action) => {
    action.setSubmitting(true);
    dispatch(updateSettings(values)).then(({ payload }) => {
      action.setSubmitting(false);
      const newPath = payload?.settings?.path || values.path;
      const oldPath = settings?.path;
      if (newPath !== oldPath) {
        window.location.href = site_url + "/" + newPath + "/settings";
      }
    });
  };

  return (
    <Flex
      width="100%"
      bg="#FFF"
      direction={{ base: "column", md: "column", lg: "row" }}
      alignItems="start"
      justifyContent="space-between"
      gap="24px"
    >
      <LeftBar />

      {isSettingsFetching ? (
        <SettingsSkeleton />
      ) : (
        <>
          {tab === 'my-settings' && <MySettings />}
          {tab === 'users-role' && <UsersRole />}

          <Formik
            enableReinitialize
            initialValues={settings}
            onSubmit={onSubmit}
          >
            {() => (
              <>
                {tab === 'boards-settings' && <ZenBoardSettings />}
                {tab === 'permission' && <Permission />}
                {tab === 'notification' && <Notifications />}
              </>
            )}
          </Formik>
        </>
      )}
    </Flex>
  );
};

export default Settings;
