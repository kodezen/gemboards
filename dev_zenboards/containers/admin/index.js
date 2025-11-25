
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { Formik } from 'formik';
import AdminSettingsForm from './components/AdminSettingsForm.js';
import { Box, Button, Flex, Icon, Image, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { API, is_pro_active, license_page_url, logo_url, site_url } from '@ZBUtils/helper.js';
import { primaryBtn } from '../../../assets/scss/chakra.js';
import AdminSettingsSkeleton from './components/AdminSettingsSkeleton.js';
import { lockedContent } from '../../../assets/staticIcons/index.js';
import { getSettings, updateSettings } from '@ZBRedux/slices/settingSlice/settingSlice.js';

const AdminSettings = () => {
  const { data: settings } = useSelector(state => state.settings);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getSettings())
  }, []);

  const handleSubmit = (values, action) => {
    action.setSubmitting(true)
    const { websock_status, ...rest } = values;
    dispatch(updateSettings({ ...rest, websock_status: websock_status ? 'running' : 'stopped' })).then(() => {
      dispatch(getSettings());
      if(Number(values.logo) !== Number(settings.logo)) {
        API.get(`wp/v2/media/${values.logo}`).then((res) => {
          window.ZenBoardsGlobal.logo_url = res.data.source_url;
        });
        
      }
      action.setSubmitting(false)
    });
  }

  return (
    <Box className="zenboards-settings">
      {!settings ? (
        <AdminSettingsSkeleton />
      ) : (
        <Formik
          enableReinitialize={true}
          initialValues={{
            ...settings,
          } ?? {}}
          onSubmit={handleSubmit}
        >
          {({ submitForm, dirty, isSubmitting }) => {
            return (
              <>
                <Box
                  padding={'24px'}
                  display={'flex'}
                  alignItems={'center'}
                  justifyContent={'space-between'}
                  gap={'10px'}
                  bg={"#FFF"}
                  marginBottom={'40px'}
                  marginLeft={'-20px'}
                >
                  <Box
                    display={'flex'}
                    alignItems={'center'}
                    gap={'10px'}
                  >
                    <Image
                      src={logo_url}
                      alt="site_logo"
                      width="36px"
                      objectFit="cover"
                      borderRadius="md"
                    />
                    <Text
                      fontSize={'18px'}
                      fontWeight={500}
                      color={' var(--zencom-font-color)'}
                      margin={0}
                    >
                      {settings?.title + " " + __("Settings", "zencommunity")}
                    </Text>
                  </Box>
                  <Button onClick={submitForm} disabled={!dirty || isSubmitting} loading={isSubmitting}
                    {...primaryBtn}
                  >{__("Save changes", "zencommunity")}</Button>
                </Box>

                <AdminSettingsForm />

                {is_pro_active && (
                  <Box
                    width={{ base: "100%", sm: "100%", md: "100%", xl: "900px" }}
                    padding="24px" gap="24px" display="flex" justifyContent="space-between" alignItems="center" bg="#FFF" borderRadius="4px"
                    margin={'40px auto'}
                    boxShadow={"0 0 1px 0 rgba(20, 26, 36, 0.30), 0 2px 4px 0 rgba(20, 26, 36, 0.10)"}
                  >
                    <Flex gap={'12px'}>
                      <Icon as={lockedContent}></Icon>
                      <Flex flexDirection={'column'} >
                        <Text
                          fontSize={'20px'}
                          fontWeight={'500'}
                          lineHeight={"30px"}
                        >
                          {__("Manage license ", "zencommunity")}
                        </Text>
                        <Text
                          color={'#586774'}
                          fontSize={'14px'}
                          fontWeight={'400'}
                          lineHeight={"20px"}
                        >
                          {__("View and manage your license", "zencommunity")}
                        </Text>
                      </Flex>
                    </Flex>
                    <Button
                      {...primaryBtn}
                      onClick={() => window.open(license_page_url)}
                    >{__("Manage license", "zencommunity")}</Button>
                  </Box>
                )}
              </>
            )
          }}
        </Formik>
      )}
    </Box>
  );
}



export default AdminSettings;
