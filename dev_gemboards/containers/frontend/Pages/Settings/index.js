import React, { useEffect } from 'react';
import { Flex } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { Formik } from 'formik';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import LeftBar from './LeftBar';
import Notifications from './Tabs/Notifications.js';
import MySettings from './Tabs/MySettings';
import Permission from './Tabs/Permission';
import UsersRole from './Tabs/UsersRole';
import GemBoardsSettings from './Tabs/GemBoardsSettings';
import { getSettings, updateSettings } from '@GemBoardsRedux/slices/settingSlice/settingSlice';
import { current_user_can, site_url } from '@GemBoardsUtils/helper';
import SettingsSkeleton from '@GemBoardsComponents/Skeletons/SettingsSkeleton';
import ErrorPage from '@GemBoardsComponents/ErrorPage';

const Settings = () => {
  const { data: settings, isSettingsFetching } = useSelector((state) => state?.settings);
  const locationQuery = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isUserManageEverything = current_user_can?.manage_options;
  const userCanManageSettings = current_user_can?.manage_gemboards;

  const tabMatch = locationQuery.search.match(/[?&]tab=([^&]+)/);
  const tab = tabMatch ? tabMatch[1] : (userCanManageSettings ? 'boards-settings' : 'my-settings');

  const validTabs = ['my-settings', 'boards-settings', 'users-role', 'permission', 'notification'];
  const restrictedTabs = ['boards-settings', 'users-role', 'permission', 'notification'];

  useEffect(() => {
    if (isUserManageEverything && (!settings || Object.keys(settings).length === 0)) {
      dispatch(getSettings());
    }
  }, [isUserManageEverything, settings]);

  useEffect(() => {
    if (!userCanManageSettings && restrictedTabs.includes(tab)) {
      navigate('/settings?tab=my-settings', { replace: true });
    }
  }, [userCanManageSettings, tab, navigate]);

  useEffect(() => {
    if (!tabMatch) {
      const defaultTab = userCanManageSettings ? 'boards-settings' : 'my-settings';
      navigate(`/settings?tab=${defaultTab}`, { replace: true });
    }
  }, [tabMatch, userCanManageSettings, navigate]);

  const onSubmit = async (values, action) => {
    action.setSubmitting(true);
    dispatch(updateSettings(values)).then(({ payload }) => {
      action.setSubmitting(false);
      const newPath = payload?.settings?.path || values.path;
      const oldPath = settings?.path;
      if (newPath !== oldPath) {
        window.location.href = site_url + "/" + newPath + "/settings?tab=" + tab;
      }
    });
  };

  if (!validTabs.includes(tab)) {
    return <ErrorPage />;
  }

  if (!userCanManageSettings && restrictedTabs.includes(tab)) {
    return null;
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
      <LeftBar userCanManageSettings={userCanManageSettings} />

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
