import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, FileUpload, Flex, Icon, Image, Input, RadioGroupItem, RadioGroupItemHiddenInput, RadioGroupItemIndicator, RadioGroupItemText, RadioGroupRoot, Text } from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import Select from 'react-select';
import { useDispatch, useSelector } from 'react-redux';
import ZenComTopBar from '@ZBComponents/ZenComTopBar';
import Checkbox from '@ZBComponents/Formik/Checkbox';
import { mediaFileUploader, site_url } from '@ZBUtils/helper';
import { MdOutlineFileUpload } from "react-icons/md";
import CheckBoxAndSwitch from '@ZBComponents/CheckBoxAndSwitch';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';
import { updateSettings } from '@ZBRedux/slices/settingSlice/settingSlice';
import ZBLabel from '@ZBComponents/Chakra/Labels';
import { primaryBtn, settingsContent } from '../../../../assets/scss/chakra';
import SettingsUploadImage from '@ZBComponents/SettingUploadImage';

const radioItems = [
    {
        label: __("Everyone", "zencommunity"),
        value: "guest",
    },
    {
        label: __("Only logged in members", "zencommunity"),
        value: "logged",
    },
    {
        label: __("Only selected user role", "zencommunity"),
        value: "roles",
    },
];

const notificationPositions = [
    {
        label: __("Top Left", "zencommunity"),
        value: "top-left",
    },
    {
        label: __("Top Center", "zencommunity"),
        value: "top-center",
    },
    {
        label: __("Top Right", "zencommunity"),
        value: "top-right",
    },
    {
        label: __("Bottom Left", "zencommunity"),
        value: "bottom-left",
    },
    {
        label: __("Bottom Center", "zencommunity"),
        value: "bottom-center",
    },
    {
        label: __("Bottom Right", "zencommunity"),
        value: "bottom-right",
    },
];

const AdminSettingsForm = () => {
    const { setFieldValue, values, handleSubmit, dirty } = useFormikContext();
    const { data: settingsData } = useSelector(state => state.settings)
    const [roleOptions, setRoleOptions] = useState([]);
    const [siteLogo, setSiteLogo] = useState(null);
    const [siteLogoPreview, setSiteLogoPreview] = useState(null);
    const visibilityRoles = Object.entries(settingsData?.roles || {}).map(([key, value]) => ({
        label: String(value),
        value: key
    }));
    const dispatch = useDispatch();

    useEffect(() => {
        if (settingsData.roles) {
            setRoleOptions(Object.entries(settingsData.roles).map(([value, label]) => ({ label, value })))
        }
    }, [settingsData.roles])

    useEffect(() => {
        if (settingsData?.settings?.site_logo) {
            setSiteLogo(settingsData.settings.site_logo);
        }
    }, [settingsData?.settings?.site_logo]);

    const generalHandleSubmit = (e) => {
        e.preventDefault();

        const pathValue = values?.path?.trim();

        if (!pathValue || pathValue === "/") {
            if (values?.load_on_entire_site !== true) {
                dispatch(
                    showNotification({
                        message: __("You must active 'Enable Load on entire site' when no Community path is provided.", "zencommunity"),
                        isShow: true,
                        type: "error",
                    })
                );

                return;
            }
        }

        handleSubmit();
    };

    useEffect(() => {
        const pathValue = values?.path?.trim();

        if (!pathValue || pathValue === "/") {
            setFieldValue("load_on_entire_site", true);
        }
    }, [values?.path, setFieldValue]);

    const handleSiteLogoUpload = async (file) => {
        try {
            const res = await mediaFileUploader("site_logo", file);
            dispatch(updateCommunitySettings({
                media_ids: [res?.id]
            }))
        } catch (error) {
            // eslint-disable-next-line
            console.error("Upload failed:", error);
        }
    };

    return (
        <Flex {...settingsContent}>
            <Flex flexDirection="column" gap="16px" padding="24px" bg="#FFF" borderRadius="4px" border="1px solid var(--zenboards-border-color)" boxShadow="var(--zencom-shadow)">
                <Flex w="100%" flexDirection='column'>
                    <Flex direction="column" gap={1}>
                        <Text fontSize="14px" fontWeight="500" margin='0'>
                            {__('Site logo', 'zenboards')}
                        </Text>

                        <Text fontSize="14px" color="#586774" fontWeight="400" margin='0'>
                            {__('Upload logo with recommended 180x180px size.', 'zenboards')}
                        </Text>
                    </Flex>

                    <FileUpload.Root
                        mt="16px"
                        maxFiles={1}
                        onFileChange={(details) => {
                            const file = details.acceptedFiles?.[0];
                            if (file) {
                                handleSiteLogoUpload(file);
                                const imageUrl = URL.createObjectURL(file);
                                setSiteLogoPreview(imageUrl);
                            } else {
                                setSiteLogoPreview(null);
                            }
                        }}
                    >
                        <FileUpload.HiddenInput />
                        <FileUpload.Trigger asChild>
                            <Button
                                {...primaryBtn}
                                borderRadius="4px"
                                color="white"
                                p="2px 8px"
                                size="sm"
                            >
                                {siteLogo ? __('Change', 'zencommunity') : __('Upload', 'zencommunity')}
                            </Button>
                        </FileUpload.Trigger>
                    </FileUpload.Root>
                </Flex>

                <Flex justifyContent="space-between" alignItems="center" width="100%">
                    <Flex flexDirection="column" gap="4px" alignItems="flex-start">
                        <Text fontSize="14px" color="var(--zenboards-font-black)" fontWeight="500" margin='0'>
                            {__("Zenboard title", "zenboards")}
                        </Text>
                        <Text fontSize="14px" color="#586774" fontWeight="400" margin='0'>
                            {__("This title will appear in meta tags and email notifications.", "zenboards")}
                        </Text>
                    </Flex>
                    <Input
                        width="224px"
                        padding="10px"
                        border="1px solid #CBD1D7"
                        borderRadius="4px"
                        placeholder={__("Zenboard title", "zenboards")}
                        value={values.title || ""}
                        onChange={(e) => setFieldValue("title", e.target.value)}
                    />
                </Flex>

                <Flex justifyContent="space-between" alignItems="center" width="100%">
                    <Flex flexDirection="column" gap="4px" alignItems="flex-start">
                        <Text fontSize="14px" color="var(--zenboards-font-black)" fontWeight="500" margin='0'>
                            {__("Zenboard path", "zenboards")}
                        </Text>
                        <Text fontSize="14px" color="#586774" fontWeight="400" margin='0'>
                            {__("This title will appear in meta tags and email notifications.", "zenboards")}
                        </Text>
                    </Flex>

                    <Input
                        width="224px" padding="10px" border="1px solid #CBD1D7" borderRadius="4px" placeholder={__("Zenboard path", "zenboards")}
                        value={values.path || ""}
                        onChange={(e) => {
                            const newPath = e.target.value;
                            setFieldValue("path", newPath);
                            window.ZenBoardsGlobal.path = newPath;
                        }}
                    />
                </Flex>

                <Checkbox
                    title={__("Enable load on entire site", "zencommunity")}
                    name='load_on_entire_site'
                />

                <Flex justifyContent="space-between" alignItems="start" width="100%">
                    <Flex flexDirection="column" gap="4px" alignItems="flex-start" width="100%">
                        <Text fontSize="14px" color="var(--zenboards-font-black)" fontWeight="500" margin='0'>
                            {__("Notification position", "zenboards")}
                        </Text>
                        <Text fontSize="14px" color="#586774" fontWeight="400" margin='0'>
                            {__("Set your in app notification position", "zenboards")}
                        </Text>
                    </Flex>

                    <Select
                        className="zenboards-select zenboards-select--300"
                        classNamePrefix="zenboards-select"
                        options={notificationPositions}
                        value={notificationPositions.find(option => values?.notification_position?.includes(option.value))}
                        onChange={(option) => {
                            setFieldValue('notification_position', option.value)
                        }}
                    />
                </Flex>
            </Flex>
        </Flex>
    );
};

export default AdminSettingsForm;
