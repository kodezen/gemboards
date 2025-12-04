
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { Formik } from 'formik';
import AdminSettingsForm from './components/AdminSettingsForm.js';
import { Box, Button, Flex, Icon, Image, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { API, is_pro_active, license_page_url, logo_url, title } from '@ZBUtils/helper.js';
import { primaryBtn } from '../../../assets/scss/chakra.js';
import AdminSettingsSkeleton from './components/AdminSettingsSkeleton.js';
import { lockedContent } from '../../../assets/staticIcons/index.js';
import { getSettings, updateSettings } from '@ZBRedux/slices/settingSlice/settingSlice.js';

const AdminSettings = () => {
  const { data: settings } = useSelector(state => state.settings);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!settings) {
      dispatch(getSettings())
    }
  }, [settings]);

  const handleSubmit = (values, action) => {
    action.setSubmitting(true)
    const { websock_status, ...rest } = values;
    dispatch(updateSettings({ ...rest })).then(() => {
      // dispatch(getSettings());
      if (Number(values.logo) !== Number(settings.logo)) {
        API.get(`wp/v2/media/${values.logo}`).then((res) => {
          window.ZenBoardsGlobal.logo_url = res.data.source_url;
          window.ZenBoardsGlobal.logo = values.logo;
        });
      } else {
        window.ZenBoardsGlobal.logo = values.logo;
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
          {({ submitForm, dirty, isSubmitting, values }) => {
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
                      color={' var(--zenboards-font-black)'}
                      margin={0}
                    >
                      {(title || values?.title) + " " + __("Settings", "zenboards")}
                    </Text>
                  </Box>

                  <Button
                    onClick={submitForm}
                    disabled={!dirty || isSubmitting}
                    loading={isSubmitting}
                    size="sm" 
                    bg="#388BFF"
                  >
                    {__("Save changes", "zenboards")}
                  </Button>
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
                          {__("Manage license ", "zenboards")}
                        </Text>
                        <Text
                          color={'#586774'}
                          fontSize={'14px'}
                          fontWeight={'400'}
                          lineHeight={"20px"}
                        >
                          {__("View and manage your license", "zenboards")}
                        </Text>
                      </Flex>
                    </Flex>

                    <Button
                      {...primaryBtn}
                      onClick={() => window.open(license_page_url)}
                    >{__("Manage license", "zenboards")}</Button>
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
