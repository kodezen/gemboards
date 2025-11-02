import { Box, Text, Button, Input, Flex, VStack } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import ZenTopBar from '@ZBComponents/ZenTopBar';
import { Formik } from 'formik';
// import useLocationQuery from '@Hooks/useLocationQuery';
import LeftBar from './LeftBar';
import Notifications from './Tabs/Notifications.js';
import MySettings from './Tabs/MySettings';
import Permission from './Tabs/Permission';
import UsersRole from './Tabs/UsersRole';
import { useLocation } from 'react-router-dom';
import Trash from './Tabs/Trash';
import Addons from './Tabs/Addons';
import { useEffect } from 'react';
import { getSettings, updateSettings, updateZenboardSettings } from '@ZBRedux/slices/settingSlice/settingSlice';
import { useDispatch, useSelector } from 'react-redux';
import { current_user_can, site_url } from '@ZBUtils/helper';
import ZenBoardSettings from './Tabs/ZenBoardSettings';

const Settings = () => {
  const settings = useSelector((state) => state?.settings.data);
  const locationQuery = useLocation();
  const dispatch = useDispatch();
  const isUserManageEverything = current_user_can?.manage_options;

  const tabMatch = locationQuery.search.match(/[?&]tab=([^&]+)/);
  const tab = tabMatch ? tabMatch[1] : 'boards-settings';

  useEffect(() => {
    if(isUserManageEverything){
      dispatch(getSettings());
    }
  },[isUserManageEverything])

  const onSubmit = async (values, action) => {
    action.setSubmitting(true);
    await dispatch(updateSettings(values));
    dispatch(updateSettings(values)).then(({payload}) => {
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
        {tab === 'my-settings' && <MySettings />}
        {tab === 'users-role' && <UsersRole />}
        <Formik 
          enableReinitialize 
          initialValues={settings} 
          onSubmit={onSubmit}
          >
          {() => (
            <>
              {tab === 'permission' && <Permission />}
              {tab === 'notification' && <Notifications />}
              {tab === 'boards-settings' && <ZenBoardSettings />}
            </>
          )}
        </Formik>
        {/* {tab === 'trash' && <Trash />}
        {tab === 'add-ons' && <Addons />} */}
    </Flex>
  );
};

export default Settings;
