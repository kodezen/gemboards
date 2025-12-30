import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Input, Spinner, Text } from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import ZBLabel from '@GemBoardsComponents/Chakra/Labels';
import { commonInput, primaryBtn, settingsContent } from '../../../../../../assets/scss/chakra';
import ZenTopBar from '@GemBoardsComponents/ZenTopBar';
import SettingsUploadImage from '@GemBoardsComponents/SettingUploadImage';
import Select from 'react-select';
import { notificationPositions, notification_position } from '@GemBoardsUtils/helper';

const ZenBoardSettings = () => {
    const { setFieldValue, values, dirty, handleSubmit, isSubmitting } = useFormikContext();

    return (
        <>
            <Flex {...settingsContent} boxShadow="var(--gemboards-shadow)">
                <ZenTopBar
                    isStickyScroll={true}
                    title={__("Gemboards Settings", "gemboards")}
                    subtitle={__("Main settings overview and configuration hub", "gemboards")}
                    rightContent={
                        <Button {...primaryBtn} loading={isSubmitting} disabled={isSubmitting || !dirty} onClick={handleSubmit}>
                            {isSubmitting ? (
                                <>
                                    <Spinner
                                        color="var(--gemboards-primary-color)"
                                        css={{ "--spinner-track-color": "var(--gemboards-secondary-color)" }}
                                    />

                                    {__('Save changes', 'gemboards')}
                                </>
                            ) : __('Save changes', 'gemboards')}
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
                        boxShadow="var(--gemboards-shadow)"
                    >
                        {/* Upload Photo */}
                        <SettingsUploadImage
                            title={__('Site logo', 'gemboards')}
                            subtitle={__('Upload logo with recommended 180x180px size.', 'gemboards')}
                            name="logo"
                            value={values?.logo}
                            saveValueHandler={(img) => setFieldValue('logo', img)}
                        />

                        <Flex justifyContent="space-between" alignItems="center" width="100%">
                            <Flex flexDirection="column" gap="4px" alignItems="flex-start">
                                <Text fontSize="14px" fontWeight="500" color="var(--gemboards-font-black)">{__('Gemboards title', 'gemboards')}</Text>
                                <Text fontSize="14px" fontWeight="400" color="var(--gemboards-gray-color)">{__('This title will appear in meta tags and email notifications.', 'gemboards')}</Text>
                            </Flex>
                            <Input
                                width="224px"
                                padding="10px"
                                borderRadius="4px"
                                placeholder={__("Gemboards title", "gemboards")}
                                value={values.title || ""}
                                onChange={(e) => setFieldValue("title", e.target.value)}
                                {...commonInput}
                            />
                        </Flex>

                        <Flex justifyContent="space-between" alignItems="center" width="100%">
                            <Flex flexDirection="column" gap="4px" alignItems="flex-start">
                                <Text fontSize="14px" fontWeight="500" color="var(--gemboards-font-black)">{__('Gemboards path', 'gemboards')}</Text>
                                <Text fontSize="14px" fontWeight="400" color="var(--gemboards-gray-color)">{__('This title will appear in meta tags and email notifications.', 'gemboards')}</Text>
                            </Flex>

                            <Input
                                width="224px" padding="10px"
                                borderRadius="4px"
                                placeholder={__("Gemboards path", "gemboards")}
                                value={values.path || ""}
                                onChange={(e) => {
                                    const newPath = e.target.value;
                                    setFieldValue("path", newPath);
                                    window.GemBoardsGlobal.path = newPath;
                                }}
                                {...commonInput}
                            />
                        </Flex>

                        <Flex justifyContent="space-between" alignItems="start" width="100%">
                            <Flex flexDirection="column" gap="4px" alignItems="flex-start" width="100%">
                                <Text fontSize="14px" fontWeight="500" color="var(--gemboards-font-black)" margin='0'>
                                    {__("Notification position", "gemboards")}
                                </Text>
                                <Text fontSize="14px" fontWeight="400" color="var(--gemboards-gray-color)" margin='0'>
                                    {__("Set your in app notification position", "gemboards")}
                                </Text>
                            </Flex>

                            <Select
                                className="gemboards-select gemboards-select--300"
                                classNamePrefix="gemboards-select"
                                options={notificationPositions}
                                value={notificationPositions.find(option => (values?.notification_position || notification_position)?.includes(option.value))}
                                onChange={(option) => {
                                    setFieldValue('notification_position', option.value);
                                    window.GemBoardsGlobal.notification_position = option.value;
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
