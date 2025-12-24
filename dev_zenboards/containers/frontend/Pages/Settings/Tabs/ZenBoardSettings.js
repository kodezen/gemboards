import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Input, Spinner, Text } from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import ZBLabel from '@ZBComponents/Chakra/Labels';
import { commonInput, primaryBtn, settingsContent } from '../../../../../../assets/scss/chakra';
import ZenTopBar from '@ZBComponents/ZenTopBar';
import SettingsUploadImage from '@ZBComponents/SettingUploadImage';
import Select from 'react-select';
import { notificationPositions, notification_position } from '@ZBUtils/helper';

const ZenBoardSettings = () => {
    const { setFieldValue, values, dirty, handleSubmit, isSubmitting } = useFormikContext();

    return (
        <>
            <Flex {...settingsContent} boxShadow="var(--zenboards-shadow)">
                <ZenTopBar
                    isStickyScroll={true}
                    title={__("Zenboard Settings", "zenboards")}
                    subtitle={__("Main settings overview and configuration hub", "zenboards")}
                    rightContent={
                        <Button {...primaryBtn} loading={isSubmitting} disabled={isSubmitting || !dirty} onClick={handleSubmit}>
                            {isSubmitting ? (
                                <>
                                    <Spinner
                                        color="var(--zenboards-primary-color)"
                                        css={{ "--spinner-track-color": "var(--zenboards-secondary-color)" }}
                                    />

                                    {__('Save changes', 'zenboards')}
                                </>
                            ) : __('Save changes', 'zenboards')}
                        </Button>
                    }
                />

                <Flex flexDirection="column" gap="16px" >
                    <Box width="100%"
                        gap="24px"
                        display="flex"
                        flexDirection="column"
                        alignItems="center"
                        bg="#FFF"
                        borderRadius="4px"
                        border="1px"
                        borderColor="gray.200"
                        boxShadow="var(--zenboards-shadow)"
                    >
                        {/* Upload Photo */}
                        <SettingsUploadImage
                            title={__('Site logo', 'zenboards')}
                            subtitle={__('Upload logo with recommended 180x180px size.', 'zenboards')}
                            name="logo"
                            value={values?.logo}
                            saveValueHandler={(img) => setFieldValue('logo', img)}
                        />

                        <Flex justifyContent="space-between" alignItems="center" width="100%">
                            <Flex flexDirection="column" gap="4px" alignItems="flex-start">
                                <Text fontSize="14px" fontWeight="500" color="var(--zenboards-font-black)">{__('Zenboard title', 'zenboards')}</Text>
                                <Text fontSize="14px" fontWeight="400" color="var(--zenboards-gray-color)">{__('This title will appear in meta tags and email notifications.', 'zenboards')}</Text>
                            </Flex>
                            <Input
                                width="224px"
                                padding="10px"
                                borderRadius="4px"
                                placeholder={__("Zenboard title", "zenboards")}
                                value={values.title || ""}
                                onChange={(e) => setFieldValue("title", e.target.value)}
                                {...commonInput}
                            />
                        </Flex>

                        <Flex justifyContent="space-between" alignItems="center" width="100%">
                            <Flex flexDirection="column" gap="4px" alignItems="flex-start">
                                <Text fontSize="14px" fontWeight="500" color="var(--zenboards-font-black)">{__('Zenboard path', 'zenboards')}</Text>
                                <Text fontSize="14px" fontWeight="400" color="var(--zenboards-gray-color)">{__('This title will appear in meta tags and email notifications.', 'zenboards')}</Text>
                            </Flex>

                            <Input
                                width="224px" padding="10px"
                                borderRadius="4px"
                                placeholder={__("Zenboard path", "zenboards")}
                                value={values.path || ""}
                                onChange={(e) => {
                                    const newPath = e.target.value;
                                    setFieldValue("path", newPath);
                                    window.ZenBoardsGlobal.path = newPath;
                                }}
                                {...commonInput}
                            />
                        </Flex>

                        <Flex justifyContent="space-between" alignItems="start" width="100%">
                            <Flex flexDirection="column" gap="4px" alignItems="flex-start" width="100%">
                                <Text fontSize="14px" fontWeight="500" color="var(--zenboards-font-black)" margin='0'>
                                    {__("Notification position", "zenboards")}
                                </Text>
                                <Text fontSize="14px" fontWeight="400" color="var(--zenboards-gray-color)" margin='0'>
                                    {__("Set your in app notification position", "zenboards")}
                                </Text>
                            </Flex>

                            <Select
                                className="zenboards-select zenboards-select--300"
                                classNamePrefix="zenboards-select"
                                options={notificationPositions}
                                value={notificationPositions.find(option => (values?.notification_position || notification_position)?.includes(option.value))}
                                onChange={(option) => {
                                    setFieldValue('notification_position', option.value);
                                    window.ZenBoardsGlobal.notification_position = option.value;
                                }}
                                menuPlacement="top"
                            />
                        </Flex>
                    </Box>
                </Flex>
            </Flex>
        </>
    );
};

export default ZenBoardSettings;
