import React, { useEffect } from 'react';
import { Flex } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { Formik } from 'formik';
import LeftBar from './LeftBar';
import Notifications from './Tabs/Notifications.js';
import MySettings from './Tabs/MySettings';
import Permission from './Tabs/Permission';
import UsersRole from './Tabs/UsersRole';
import GemBoardsSettings from './Tabs/GemBoardsSettings';
import { useLocation } from 'react-router-dom';
import { getSettings, updateSettings } from '@GemBoardsRedux/slices/settingSlice/settingSlice';
import { useDispatch, useSelector } from 'react-redux';
import { current_user_can, site_url } from '@GemBoardsUtils/helper';
import SettingsSkeleton from '@GemBoardsComponents/Skeletons/SettingsSkeleton';
import ErrorPage from '@GemBoardsComponents/ErrorPage';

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

  const userCanManageSettings = current_user_can?.manage_gemboards;

  if (!userCanManageSettings) {
    return (
      <ErrorPage />
    );
  }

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
          {userCanManageSettings && tab === 'users-role' && <UsersRole />}

          <Formik
            enableReinitialize
            initialValues={settings}
            onSubmit={onSubmit}
          >
            {() => (
              <>
                {userCanManageSettings && tab === 'boards-settings' && <GemBoardsSettings />}
                {userCanManageSettings && tab === 'permission' && <Permission />}
                {userCanManageSettings && tab === 'notification' && <Notifications />}
              </>
            )}
          </Formik>
        </>
      )}
    </Flex>
  );
};

export default Settings;
