import React, { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Input, Text } from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import Select from 'react-select';
import Checkbox from '@GemBoardsComponents/Formik/Checkbox';
import SettingsUploadImage from '@GemBoardsComponents/SettingUploadImage';
import { notification_position, notificationPositions, path, site_url, title } from '@GemBoardsUtils/helper';

const AdminSettingsForm = () => {
    const { setFieldValue, values } = useFormikContext();

    useEffect(() => {
        const pathValue = values?.path?.trim();

        if (!pathValue || pathValue === "/") {
            setFieldValue("load_on_entire_site", true);
        }
    }, [values?.path, setFieldValue]);

    return (
        <Flex
            direction="column"
            width={{ base: "100%", sm: "100%", md: "100%", xl: "900px" }}
            p={{ base: "12px", sm: "12px", md: "0" }}
            mx="auto"
        >
            <Flex flexDirection="column" gap="16px" padding="24px" bg="#FFF" borderRadius="4px" border="1px solid #E0E4E8" boxShadow="0px 0px 1px 0px rgba(20, 26, 36, 0.20), 0px 1px 2px 0px rgba(20, 26, 36, 0.10)">
                <SettingsUploadImage
                    title={__('Site logo', 'gemboards')}
                    subtitle={__('Upload logo with recommended 180x180px size.', 'gemboards')}
                    name="logo"
                    value={values?.logo}
                    saveValueHandler={(img) => {
                        setFieldValue('logo', img);
                        window.GemBoardsGlobal.logo = img;
                    }}
                    type="admin"
                />

                <Flex justifyContent="space-between" alignItems="center" width="100%">
                    <Flex flexDirection="column" gap="4px" alignItems="flex-start">
                        <Text fontSize="14px" fontWeight="500" color="#141A24" margin='0'>
                            {__("Gemboards title", "gemboards")}
                        </Text>
                        <Text fontSize="14px" fontWeight="400" color="#586774" margin='0'>
                            {__("This title will appear in meta tags and email notifications.", "gemboards")}
                        </Text>
                    </Flex>

                    <Input
                        width="224px"
                        padding="10px"
                        border="1px solid #E0E4E8"
                        borderRadius="4px"
                        placeholder={__("Gemboards title", "gemboards")}
                        value={values?.title || title || ""}
                        onChange={(e) => {
                            const newTitle = e.target.value;
                            setFieldValue("title", newTitle);
                            window.GemBoardsGlobal.title = newTitle;
                        }}
                    />
                </Flex>

                <Flex justifyContent="space-between" alignItems="center" width="100%">
                    <Flex flexDirection="column" gap="4px" alignItems="flex-start">
                        <Text fontSize="14px" fontWeight="500" color="#141A24" margin='0'>
                            {__("Gemboards path", "gemboards")}
                        </Text>
                        <Text fontSize="14px" fontWeight="400" color="#586774" margin='0'>
                            {__("This title will appear in meta tags and email notifications.", "gemboards")}
                        </Text>
                    </Flex>

                    <Flex border="1px solid #E0E4E8" borderRadius="4px">
                        <Text fontSize="14px" fontWeight="500" color="#586774" margin='0' bg="#F6F7F8" lineHeight="24px" padding="10px">
                            {site_url}/
                        </Text>
                        <Input
                            width="224px"
                            padding="10px"
                            border="none"
                            outline="none"
                            placeholder={__("Gemboards path", "gemboards")}
                            value={values?.path || path || ""}
                            onChange={(e) => {
                                const newPath = e.target.value;
                                setFieldValue("path", newPath);
                                window.GemBoardsGlobal.path = newPath;
                            }}
                        />
                    </Flex>
                </Flex>

                <Checkbox
                    title={__("Enable load on entire site", "gemboards")}
                    name='load_on_entire_site'
                />

                <Flex justifyContent="space-between" alignItems="start" width="100%">
                    <Flex flexDirection="column" gap="4px" alignItems="flex-start" width="100%">
                        <Text fontSize="14px" fontWeight="500" color="#141A24" margin='0'>
                            {__("Notification position", "gemboards")}
                        </Text>
                        <Text fontSize="14px" fontWeight="400" color="#586774" margin='0'>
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
            </Flex>
        </Flex>
    );
};

export default AdminSettingsForm;
