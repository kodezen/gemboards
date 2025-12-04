import React, { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Input, Text } from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import Select from 'react-select';
import Checkbox from '@ZBComponents/Formik/Checkbox';
import SettingsUploadImage from '@ZBComponents/SettingUploadImage';
import { notification_position, path, site_url, title } from '@ZBUtils/helper';

const notificationPositions = [
    {
        label: __("Top Left", "zenboards"),
        value: "top-left",
    },
    {
        label: __("Top Center", "zenboards"),
        value: "top-center",
    },
    {
        label: __("Top Right", "zenboards"),
        value: "top-right",
    },
    {
        label: __("Bottom Left", "zenboards"),
        value: "bottom-left",
    },
    {
        label: __("Bottom Center", "zenboards"),
        value: "bottom-center",
    },
    {
        label: __("Bottom Right", "zenboards"),
        value: "bottom-right",
    },
];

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
                    title={__('Site logo', 'zenboards')}
                    subtitle={__('Upload logo with recommended 180x180px size.', 'zenboards')}
                    name="logo"
                    value={values?.logo}
                    saveValueHandler={(img) => {
                        setFieldValue('logo', img);
                        window.ZenBoardsGlobal.logo = img;
                    }}
                    type="admin"
                />

                <Flex justifyContent="space-between" alignItems="center" width="100%">
                    <Flex flexDirection="column" gap="4px" alignItems="flex-start">
                        <Text fontSize="14px" fontWeight="500" color="#141A24" margin='0'>
                            {__("Zenboard title", "zenboards")}
                        </Text>
                        <Text fontSize="14px" fontWeight="400" color="#586774" margin='0'>
                            {__("This title will appear in meta tags and email notifications.", "zenboards")}
                        </Text>
                    </Flex>

                    <Input
                        width="224px"
                        padding="10px"
                        border="1px solid #E0E4E8"
                        borderRadius="4px"
                        placeholder={__("Zenboard title", "zenboards")}
                        value={values?.title || title || ""}
                        onChange={(e) => {
                            const newTitle = e.target.value;
                            setFieldValue("title", newTitle);
                            window.ZenBoardsGlobal.title = newTitle;
                        }}
                    />
                </Flex>

                <Flex justifyContent="space-between" alignItems="center" width="100%">
                    <Flex flexDirection="column" gap="4px" alignItems="flex-start">
                        <Text fontSize="14px" fontWeight="500" color="#141A24" margin='0'>
                            {__("Zenboard path", "zenboards")}
                        </Text>
                        <Text fontSize="14px" fontWeight="400" color="#586774" margin='0'>
                            {__("This title will appear in meta tags and email notifications.", "zenboards")}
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
                            placeholder={__("Zenboard path", "zenboards")}
                            value={values?.path || path || ""}
                            onChange={(e) => {
                                const newPath = e.target.value;
                                setFieldValue("path", newPath);
                                window.ZenBoardsGlobal.path = newPath;
                            }}
                        />
                    </Flex>
                </Flex>

                <Checkbox
                    title={__("Enable load on entire site", "zenboards")}
                    name='load_on_entire_site'
                />

                <Flex justifyContent="space-between" alignItems="start" width="100%">
                    <Flex flexDirection="column" gap="4px" alignItems="flex-start" width="100%">
                        <Text fontSize="14px" fontWeight="500" color="#141A24" margin='0'>
                            {__("Notification position", "zenboards")}
                        </Text>
                        <Text fontSize="14px" fontWeight="400" color="#586774" margin='0'>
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
            </Flex>
        </Flex>
    );
};

export default AdminSettingsForm;
