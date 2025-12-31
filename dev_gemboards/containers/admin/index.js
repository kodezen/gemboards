import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import React from 'react';
import { Formik } from 'formik';
import AdminSettingsForm from './components/AdminSettingsForm.js';
import { Box, Button, Flex, Image, Text, Alert, CloseButton } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { API, is_pro_active, license_page_url, logo_url, title } from '@GemBoardsUtils/helper.js';
import { primaryBtn } from '../../../assets/scss/chakra.js';
import AdminSettingsSkeleton from './components/AdminSettingsSkeleton.js';
import { lockedContent } from '../../../assets/staticIcons/index.js';
import { getSettings, updateSettings } from '@GemBoardsRedux/slices/settingSlice/settingSlice.js';

const AdminSettings = () => {
  const { data: settings } = useSelector(state => state.settings);
  const dispatch = useDispatch();
  const [showReloadDialog, setShowReloadDialog] = useState(false);
  const [loading, setLoading] = useState(Object.entries(settings).length === 0);

  useEffect(() => {
    if (Object.entries(settings).length === 0) {
      setLoading(true)
      dispatch(getSettings()).then(
        setLoading(false)
      )
    }
  }, [settings]);

  const handleReload = () => {
    window.location.reload();
  };

  const handleSubmit = (values, action) => {
    action.setSubmitting(true)
    const { websock_status, ...rest } = values;
    dispatch(updateSettings({ ...rest })).then(() => {
      if (Number(values.logo) !== Number(settings.logo)) {
        API.get(`wp/v2/media/${values.logo}`).then((res) => {
          window.GemBoardsGlobal.logo_url = res.data.source_url;
          window.GemBoardsGlobal.logo = values.logo;
        });
      } else {
        window.GemBoardsGlobal.logo = values.logo;
      }
      action.setSubmitting(false);
      setShowReloadDialog(true);
    });
  }

  return (
    <Box className="gemboards-settings">
      {loading ? (
        <AdminSettingsSkeleton />
      ) : (
        <>
          <Formik
            enableReinitialize={true}
            initialValues={{ ...settings } ?? {}}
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
                    <Box display={'flex'} alignItems={'center'} gap={'10px'}>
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
                        color={' var(--gemboards-font-black)'}
                        margin={0}
                      >
                        {(title || values?.title) + " " + __("Settings", "gemboards")}
                      </Text>
                    </Box>

                    <Button
                      onClick={submitForm}
                      disabled={!dirty || isSubmitting}
                      loading={isSubmitting}
                      size="sm"
                      bg="#388BFF"
                    >
                      {__("Save changes", "gemboards")}
                    </Button>
                  </Box>

                  {showReloadDialog && (
                    <Box m="0 auto 24px auto" width={{ base: "100%", sm: "100%", md: "100%", xl: "900px" }}>
                      <Alert.Root status="success">
                        <Alert.Indicator />
                        <Alert.Content>
                          <Alert.Title>Success!</Alert.Title>
                          <Alert.Description>
                            {__("Settings saved successfully! Please reload the page to see the updated values.", "gemboards")}
                          </Alert.Description>

                          <Flex gap={3} mt={3}>
                            <Button 
                                size="sm" 
                                variant="outline" 
                                onClick={() => setShowReloadDialog(false)}
                            >
                              {__("Cancel", "gemboards")}
                            </Button>
                            <Button 
                                size="sm" 
                                colorScheme='blue' 
                                onClick={handleReload}
                            >
                              {__("Reload", "gemboards")}
                            </Button>
                          </Flex>
                        </Alert.Content>
                        
                        <CloseButton 
                            pos="relative" 
                            top="-2" 
                            insetEnd="-2" 
                            onClick={() => setShowReloadDialog(false)} 
                        />
                      </Alert.Root>
                    </Box>
                  )}

                  <AdminSettingsForm />

                  {is_pro_active && (
                    <Box
                      width={{ base: "100%", sm: "100%", md: "100%", xl: "900px" }}
                      padding="24px" gap="24px" display="flex" justifyContent="space-between" alignItems="center" bg="#FFF" borderRadius="4px"
                      margin={'40px auto'}
                      boxShadow={"0 0 1px 0 rgba(20, 26, 36, 0.30), 0 2px 4px 0 rgba(20, 26, 36, 0.10)"}
                    >
                      <Flex gap={'12px'}>
                        <Box width="52px" height="52px" display="flex" alignItems="center" justifyContent="center" flexShrink={0}>
                          {lockedContent}
                        </Box>
                        <Flex flexDirection={'column'} >
                          <Text fontSize={'20px'} fontWeight={'500'} lineHeight={"30px"}>
                            {__("Manage license ", "gemboards")}
                          </Text>
                          <Text color={'#586774'} fontSize={'14px'} fontWeight={'400'} lineHeight={"20px"}>
                            {__("View and manage your license", "gemboards")}
                          </Text>
                        </Flex>
                      </Flex>

                      <Button
                        {...primaryBtn}
                        onClick={() => window.open(license_page_url)}
                      >{__("Manage license", "gemboards")}</Button>
                    </Box>
                  )}
                </>
              )
            }}
          </Formik>
        </>
      )}
    </Box>
  );
}

export default AdminSettings;
