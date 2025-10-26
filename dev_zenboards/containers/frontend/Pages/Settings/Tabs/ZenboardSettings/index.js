import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, FileUpload, Flex, Icon, Image, Input, RadioGroupItem, RadioGroupItemHiddenInput, RadioGroupItemIndicator, RadioGroupItemText, RadioGroupRoot, Text } from '@chakra-ui/react';
import { Formik, useFormikContext } from 'formik';
import Select from 'react-select';
import { useDispatch, useSelector } from 'react-redux';
// import ZenComTopBar from '@Components/ZenComTopBar';
// import Checkbox from '@Components/Formik/Checkbox';
// import { mediaFileUploader, site_url } from '@Utils/helper';
import { MdOutlineFileUpload } from "react-icons/md";
// import CheckBoxAndSwitch from '@Components/CheckBoxAndSwitch';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';
import ZBLabel from '@ZBComponents/Chakra/Labels';
import { primaryBtn, settingsContent } from '../../../../../../../assets/scss/chakra';
import { site_url } from '@ZBUtils/helper';
import ZenTopBar from '@ZBComponents/ZenTopBar';
import SettingsUploadImage from '@ZBComponents/SettingUploadImage';

const radioItems = [
    {
        label: __("Everyone", "zenboards"),
        value: "guest",
    },
    {
        label: __("Only logged in members", "zenboards"),
        value: "logged",
    },
    {
        label: __("Only selected user role", "zenboards"),
        value: "roles",
    },
];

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

const ZenboardSettings = () => {
    const { setFieldValue, values,dirty ,handleSubmit} = useFormikContext();
    return (
        <>
        <Flex {...settingsContent} boxShadow="var(--zenboards-shadow)">
           <ZenTopBar
                isStickyScroll={true}
                title={__("Zenboard Settings", "zenboards")}
                subtitle={__("Main settings overview and configuration hub", "zenboards")}
                rightContent={
                    <Button onClick={handleSubmit} disabled={!dirty} {...primaryBtn}>{__("Save changes", "zenboards")}</Button>
                }
            />
            <Flex flexDirection="column" gap="16px" >
                <Box width="100%" 
                //  padding='24px'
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
                    <Flex
                        // justifyContent="space-between"
                        w="100%"
                        flexDirection='column'
                        gap={7}
                    >
                        <Box>
                              <ZBLabel
                                label={__('Site logo', 'zenboards')}
                                fontSize="14px" fontWeight="500" margin='0'
                            />
                           <ZBLabel
                                label={__('Upload logo with recommended 180x180px size.', 'zenboards')}
                                fontSize="14px" color="#586774" fontWeight="400"
                                margin='0'
                            />
                            {/* <FileUpload.Root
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
                                        {logo ? __('Change', 'zenboards') : __('Upload', 'zenboards')}
                                    </Button>
                                </FileUpload.Trigger>
                            </FileUpload.Root>
                        </Box>
                        {logo || siteLogoPreview ? (
                            <Image
                                src={siteLogoPreview || `${site_url}${logo}`}
                                alt="site_logo"
                                width="100px"
                                height="100px"
                                objectFit="cover"
                                borderRadius="md"
                            />
                        ) : (
                            <Box
                                w="90px"
                                h="90px"
                                borderWidth="2px"
                                borderStyle="dashed"
                                borderRadius="6px"
                                padding="8px 12px"
                                display="flex"
                                alignItems="center"
                            >
                                <Icon
                                    as={MdOutlineFileUpload}
                                    fontSize="30px"
                                    textAlign="center"
                                    width="100%"
                                />
                            </Box>
                        )} */}
                       </Box> 
                       <Box>
                       <SettingsUploadImage
                            // title=''
                            // subtitle=''
                            name="logo"
                            value={values?.logo}
                            saveValueHandler={(img) =>setFieldValue('logo', img)}
                            />   
                       </Box>
                    </Flex>
                   

                    <Flex justifyContent="space-between" alignItems="center" width="100%">
                        <Flex flexDirection="column" gap="4px" alignItems="flex-start">
                            <ZBLabel type='basic' label={__("Zenboard title", "zenboards")} margin='0' />
                            <ZBLabel type='simple' label={__("This title will appear in meta tags and email notifications.", "zenboards")} margin='0'/>
                        </Flex>
                        <Input 
                        width="224px" 
                        padding="10px" 
                        border="1px solid #CBD1D7"
                        borderRadius="4px" 
                        placeholder={__("Zenboard title", "zenboards")} 
                        // defaultValue={values?.title} 
                         value={values.title || ""}  
                        onChange={(e) => setFieldValue("title", e.target.value)} />
                    </Flex>
                    <Flex justifyContent="space-between" alignItems="center" width="100%">
                        <Flex flexDirection="column" gap="4px" alignItems="flex-start">
                            <ZBLabel type='basic' label={__("Zenboard path", "zenboards")} margin='0' />
                            <ZBLabel type='simple' label={__("This title will appear in meta tags and email notifications.", "zenboards")} margin='0' />
                        </Flex>
                        <Input
                            width="224px" padding="10px" border="1px solid #CBD1D7" borderRadius="4px" placeholder={__("Zenboard path", "zenboards")}
                            // defaultValue={values?.path}
                            value={values.path || ""} 
                            onChange={(e) => {
                                const newPath = e.target.value;
                                setFieldValue("path", newPath);
                                window.ZenBoardsGlobal.path = newPath;
                            }}
                        />
                    </Flex>
                </Box>
            </Flex>
        </Flex>

</>
    );
};

export default ZenboardSettings;