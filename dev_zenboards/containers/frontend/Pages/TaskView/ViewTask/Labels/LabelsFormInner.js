import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Input, Separator, Text } from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import { useClickOutside } from '@ZBHooks/index';
import { FiPlus } from 'react-icons/fi';
import { RiArrowLeftSLine } from 'react-icons/ri';
import { IoMdClose } from 'react-icons/io';
import { useDispatch } from 'react-redux';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';
import { createLabel } from '@ZBRedux/slices/BoardSlice/TaskDetailsActions/TaskDetailsActions';

const LabelsFormInner = ({
    setIsOpen,
    setIsOpenForm,
    dropdownRef,
    cardData = {},
    boardLabels = [],
    selectedColor,
    setSelectedColor,
    toggleLabel,
}) => {
    useClickOutside(dropdownRef, () => {
        setIsOpen(false);
        setIsOpenForm(false);
    }); //custom_hook;
    const { setFieldValue, resetForm, setSubmitting, values } = useFormikContext();
    const [labelTitle, setLabelTitle] = useState('');

    const dispatch = useDispatch();

    const handleSave = () => {
        if (!labelTitle.trim()) {
            dispatch(showNotification({
                message: __('Please enter a label title', 'zenboards'),
                isShow: true,
                type: 'error',
            }))
            return;
        }

        setFieldValue('column_id', cardData?.column_id);
        setFieldValue('board_id', cardData?.board_id);
        setFieldValue('task_id', cardData?.task_id);

        dispatch(createLabel({
            payloadData: {
                name: labelTitle,
                bg_color: values?.label?.bg_color,
                text_color: values?.label?.text_color,
            },
            board_id: cardData?.board_id,
            column_id: cardData?.column_id,
            task_id: cardData?.task_id,
        }))
        .then(({payload : {res : {data}}}) => {
            const newLabel = {
                name: data.name,
                bg_color: data.meta.bg_color,
                text_color: data.meta.text_color,
                id: data.id,
            }
            setSelectedColor(newLabel);
            toggleLabel(data?.id);
        })
        .finally(() => {
            setLabelTitle('');
            setIsOpenForm(false);
            setIsOpen(true);
            resetForm();
            setSubmitting(false);
        });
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

                <Field
                    as={Input}
                    name="label.name"
                    placeholder={__('Enter label name', 'zenboards')}
                    size="sm"
                    type="text"
                    defaultValue={labelTitle}
                    onBlur={(e) => setFieldValue('label.name', e.target.value)}
                    onChange={(e) => setLabelTitle(e.target.value)}
                />
            </Box>

            <Separator width="100%" />

            <Box padding="16px 0">
                <Text fontSize="14px" fontWeight="500" lineHeight="20px" marginBottom="5px">Colors</Text>

                <Flex flexWrap='wrap' gap="4px" width="100%">
                    {boardLabels.map(color => (
                        <Box
                            key={color.id}
                            width="24px"
                            height="24px"
                            borderRadius="full"
                            bg={color?.bg_color}
                            cursor="pointer"
                            border={selectedColor?.id === color.id ? "2px solid #000" : "1px solid #fff"}
                            onClick={() => setSelectedColor(color)}
                            _hover={{
                                transform: "scale(1.1)",
                                transition: "transform 0.2s"
                            }}
                        />
                    ))}
                    {values?.label && (
                        <Box
                            width="24px"
                            height="24px"
                            borderRadius="full"
                            bg={values?.label?.bg_color}
                            cursor="pointer"
                            border={"2px solid #000"}
                            onClick={() => setSelectedColor(values?.label)}
                            _hover={{
                                transform: "scale(1.1)",
                                transition: "transform 0.2s"
                            }}
                        />
                    )}
                    <Button variant="outline" as="label"
                        onClick={() => setSelectedColor(null)} size="xs" p={0} borderRadius="full">
                        <FiPlus />
                        <Field
                            as={Input}
                            name="label.bg_color"
                            type="color"
                            aria-hidden="true"
                            hidden
                            tabIndex="-1"
                            onInput={(e) => {
                                const bgColor = e.target.value;
                                setFieldValue('label.text_color', getTextColor(bgColor).textColor);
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






/**
 * A utility to determine a dynamic, vibrant text color for a given background color.
 * The function analyzes the background color's hue and luminance to generate a
 * contrasting and visually appealing text color.
 *
 * @param {string} bgColor The background color in hexadecimal format (e.g., "#RRGGBB" or "RRGGBB").
 * @returns {Object} An object containing both the original background color and the calculated text color.
 * Returns { bgColor, textColor }. The colors are in uppercase hex format.
 */
function getTextColor(bgColor) {
    // Helper function to convert RGB to HSL
    function rgbToHsl(r, g, b) {
        r /= 255, g /= 255, b /= 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;
        if (max === min) {
            h = s = 0; // achromatic
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }
        return [h, s, l];
    }

    // Helper function to convert HSL to RGB
    function hslToRgb(h, s, l) {
        let r, g, b;
        if (s === 0) {
            r = g = b = l; // achromatic
        } else {
            const hue2rgb = (p, q, t) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1 / 6) return p + (q - p) * 6 * t;
                if (t < 1 / 2) return q;
                if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
                return p;
            };
            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            r = hue2rgb(p, q, h + 1 / 3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1 / 3);
        }
        return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
    }

    // Ensure the color code is valid and remove the '#' if present.
    const hexColor = bgColor.startsWith('#') ? bgColor.slice(1) : bgColor;
    if (hexColor.length !== 6) {
        console.error("Invalid hex color format. Please use 6 digits (e.g., 'FFFFFF').");
        return { bgColor: '', textColor: '' };
    }

    // Convert hex to RGB.
    const r = parseInt(hexColor.substring(0, 2), 16);
    const g = parseInt(hexColor.substring(2, 4), 16);
    const b = parseInt(hexColor.substring(4, 6), 16);

    // Convert RGB to HSL.
    let [h, s, l] = rgbToHsl(r, g, b);

    // Manipulate HSL values for a high-contrast, dynamic text color.
    // We'll flip the hue by 180 degrees (0.5 in HSL space).
    h = (h + 0.5) % 1;

    // We'll also flip the lightness to ensure contrast.
    // If the background is dark (l < 0.5), make the text light (e.g., 0.9).
    // If the background is light (l >= 0.5), make the text dark (e.g., 0.2).
    l = l < 0.5 ? 0.9 : 0.2;

    // Keep saturation high for vibrancy, unless the original is very low.
    s = Math.max(s, 0.7);

    // Convert the new HSL back to RGB.
    const [newR, newG, newB] = hslToRgb(h, s, l);

    // Convert the new RGB to a hex string.
    const toHex = (c) => `0${c.toString(16)}`.slice(-2).toUpperCase();
    const textColor = `#${toHex(newR)}${toHex(newG)}${toHex(newB)}`;

    return { bgColor: `#${hexColor.toUpperCase()}`, textColor };
}
