import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Input, Separator, Text } from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import { RiArrowLeftSLine } from 'react-icons/ri';
import { IoMdClose } from 'react-icons/io';

const availableColors = [
    { id: 'color1', bg_color: '#e8f5e8', text_color: '#4bce97' },
    { id: 'color2', bg_color: '#fef7e0', text_color: '#f5cd47' },
    { id: 'color3', bg_color: '#fef2e8', text_color: '#faa53d' },
    { id: 'color4', bg_color: '#fdeef7', text_color: '#e774bb' },
    { id: 'color5', bg_color: '#f7f2ff', text_color: '#9f8fef' },
    { id: 'color6', bg_color: '#e8f4ff', text_color: '#579dff' },
    { id: 'color7', bg_color: '#e8f7f9', text_color: '#60c6d2' },
    { id: 'color8', bg_color: '#f1f8e8', text_color: '#94c748' },
    { id: 'color9', bg_color: '#fdeaea', text_color: '#e96868' },
    { id: 'color10', bg_color: '#f5f5f5', text_color: '#d3d3d3' },
    { id: 'color11', bg_color: '#eff0f2', text_color: '#6b778c' },
    { id: 'color12', bg_color: '#ffefef', text_color: '#ff8b8b' },
    { id: 'color13', bg_color: '#f3efff', text_color: '#a382ff' },
    { id: 'color14', bg_color: '#e8f7f9', text_color: '#4dc2d1' },
    { id: 'color15', bg_color: '#fff2e8', text_color: '#ffaf66' },
    { id: 'color16', bg_color: '#f8f2ff', text_color: '#d99bff' },
    { id: 'color17', bg_color: '#f0f9fe', text_color: '#8ed1f7' },
    { id: 'color18', bg_color: '#eff0f2', text_color: '#5d6b8a' },
    { id: 'color19', bg_color: '#fff8e1', text_color: '#ffd351' },
    { id: 'color20', bg_color: '#f0f8ee', text_color: '#7bc86c' }
];

const LabelsFormInner = ({
    setIsOpen,
    setIsOpenForm,
    dropdownRef,
    cardData = {},
    onCreateLabel,
}) => {
    const { setFieldValue, handleSubmit } = useFormikContext();
    const [selectedColor, setSelectedColor] = useState(availableColors[0]);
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
                    {availableColors.map(color => (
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
