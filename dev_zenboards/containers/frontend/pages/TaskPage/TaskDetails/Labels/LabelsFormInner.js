import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Input, Separator, Text } from '@chakra-ui/react';
import { Field, FieldArray, useFormikContext } from 'formik';
import { FaArrowLeft } from "react-icons/fa6";
import { useClickOutside } from '@ZHooks/index';
import { FiPlus } from 'react-icons/fi';
import { RiArrowLeftSLine } from 'react-icons/ri';
import { IoMdClose } from 'react-icons/io';

const LabelsFormInner = ({
    setIsOpen,
    setIsOpenForm,
    dropdownRef,
    cardData = {},
    board_colors = [],
    selectedColor,
    setSelectedColor,
    onCreateLabel,
}) => {
    useClickOutside(dropdownRef, () => {
        setIsOpen(false);
        setIsOpenForm(false);
    }); //custom_hook;
    const { setFieldValue, handleSubmit } = useFormikContext();
    const [labelTitle, setLabelTitle] = useState('');

    const handleSave = () => {
        if (!labelTitle.trim()) {
            alert(__('Please enter a label title', 'zenboards'));
            return;
        }

        const newLabel = {
            id: Date.now(),
            title: labelTitle.trim(),
            bg_color: selectedColor.bg_color,
            text_color: selectedColor.text_color,
            board_id: cardData?.board_id || 12,
        };

        setFieldValue('label.title', newLabel.title);
        setFieldValue('label.id', newLabel.id);
        setFieldValue('label.bg_color', newLabel.bg_color);
        setFieldValue('label.text_color', newLabel.text_color);
        setFieldValue('task_id', cardData?.task_id);
        setFieldValue('column_id', cardData?.column_id);
        setFieldValue('board_id', cardData?.board_id);

        if (onCreateLabel) {
            onCreateLabel(newLabel);
        }

        handleSubmit();

        setLabelTitle('');
        setSelectedColor(availableColors[0]);
        setIsOpenForm(false);
        setIsOpen(true);
    };

    return (
        <Flex
            width="300px"
            top="38%"
            position="absolute"
            zIndex="9999"
            alignItems="flex-start"
            flexDirection='column'
            padding="16px"
            bg="#FFF"
            borderRadius="md"
            boxShadow="md"
            ref={dropdownRef}
        >
            <Flex justifyContent="space-between" alignItems="center" width="100%" borderBottomWidth="1px" marginBottom="16px" paddingBottom="4px">
                <Button
                    variant="plain"
                    padding={0}
                    minWidth="auto"
                    size="xs"
                    onClick={() => {
                        setIsOpenForm(false);
                        setIsOpen(true);
                    }}
                >
                    <RiArrowLeftSLine />
                </Button>

                <Text color="#161A1D" fontSize="14px" fontWeight="500">
                    {__('Create Label', 'zenboards')}
                </Text>

                <Button
                    variant="plain"
                    padding={0}
                    minWidth="auto"
                    size="xs"
                    onClick={() => {
                        setIsOpenForm(false);
                        setIsOpen(false);
                    }}
                >
                    <IoMdClose />
                </Button>
            </Flex>

            <Box
                flex="1"
                h="32px"
                borderRadius="md"
                bg={selectedColor?.bg_color}
                display="flex"
                alignItems="center"
                padding="4px 8px"
                width="100%"
            >
                <Text
                    fontSize="12px"
                    fontWeight="500"
                    color={selectedColor?.text_color}
                >
                    {labelTitle || __('Label preview', 'zenboards')}
                </Text>
            </Box>

            <Box padding="16px 0" width="100%">
                <Text fontSize="14px" fontWeight="500" lineHeight="20px" marginBottom="5px">Title</Text>

                <Input
                    placeholder={__('Enter label name', 'zenboards')}
                    size="sm"
                    value={labelTitle}
                    onChange={(e) => setLabelTitle(e.target.value)}
                />
            </Box>

            <Separator width="100%" />

            <Box padding="16px 0">
                <Text fontSize="14px" fontWeight="500" lineHeight="20px" marginBottom="5px">Colors</Text>

                <Flex flexWrap='wrap' gap="4px" width="100%">
                    {board_colors.map(color => (
                        <Box
                            key={color.id}
                            width="24px"
                            height="24px"
                            borderRadius="full"
                            bg={color?.text_color}
                            cursor="pointer"
                            border={selectedColor?.id === color.id ? "3px solid #000" : "1px solid #E2E8F0"}
                            onClick={() => setSelectedColor(color)}
                            _hover={{
                                transform: "scale(1.1)",
                                transition: "transform 0.2s"
                            }}
                        />
                    ))}
                    <Button variant="outline" as="label"
                        onClick={() => setSelectedColor(null)} size="xs" p={0} borderRadius="full">
                        <FiPlus />
                        <Field
                        as={Input}
                        name="label.color"
                        type="color"
                        aria-hidden="true"  
                        hidden
                        tabIndex="-1"
                        onInput={(e) => {
                            setFieldValue('label.color', e.target.value);
                        }}
                    />
                    </Button>
                </Flex>
            </Box>

            <Separator width="100%" />

            <Button
                colorPalette="blue"
                marginTop="16px"
                onClick={handleSave}
                size="xs"
            >
                {__('Create', 'zenboards')}
            </Button>
        </Flex>
    );
};

export default LabelsFormInner;
