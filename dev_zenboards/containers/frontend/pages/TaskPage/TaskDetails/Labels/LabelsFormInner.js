import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Input, Text } from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import { FaArrowLeft } from "react-icons/fa6";
import { useClickOutside } from '@ZHooks/index';
import { FiPlus } from 'react-icons/fi';

const LabelsFormInner = ({
    isOpen,
    setIsOpen,
    setIsOpenForm,
    dropdownRef,
    cardData = {},
    board_colors = [],
    selectedColor,
    setSelectedColor
}) => {
    useClickOutside(dropdownRef, () => {
        setIsOpen(false);
        setIsOpenForm(false);
    }); //custom_hook;
    const { setFieldValue, handleSubmit } = useFormikContext();

    return (
        <Flex width="100%" top="38%" position="absolute" zIndex="9999" alignItems="center" flexDirection='column' gap="8px" padding="12px" bg="#FFF" borderRadius="md" boxShadow="md" ref={dropdownRef}>
            <Flex alignItems="center" gap="1rem">
                <FaArrowLeft cursor="pointer" onClick={() => {
                    setIsOpenForm(false);
                    setIsOpen(true);
                }} />
                <Text color="#161A1D" fontSize="14px" fontWeight="500">
                    {__('Add New Label', 'zenboards')}
                </Text>
            </Flex>

            {selectedColor !== null && <Box flex="1" h="32px" borderRadius="md" bg={selectedColor.bg_color} />}

            <Input placeholder={__('Search Labels', 'zenboards')} size="sm" onChange={(e) => {
                const value = e.target.value;
                setFieldValue('label.title', value);
                setFieldValue('label.id', selectedColor.id);
                setFieldValue('task_id', cardData?.task_id);
                setFieldValue('column_id', cardData?.column_id);
                setFieldValue('board_id', cardData?.board_id);
            }} />

            <Flex flexWrap='wrap' gap="8px" width="100%">
                {board_colors.map(color => {
                    const currentColor = color.id === selectedColor?.id ? color : false;
                    return (
                        <>
                            {currentColor ? (
                                <Box cursor="pointer" padding="12px" borderRadius="full" borderWidth="2px" borderColor="var(--zenboards-primary-color)" bg={currentColor.bg_color} color={currentColor.text_color} key={color.id} />
                            ) : (
                                <Box cursor="pointer" padding="14px" borderRadius="full" bg={color.bg_color} color={color.text_color} key={color.id} onClick={() => setSelectedColor(color)} />
                            )}
                        </>
                    )
                })}
                <Button
                    as="label"
                    onClick={() => setSelectedColor(null)}
                    variant="outline"
                    size="xs"
                    borderRadius="full"
                    p={0}
                >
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

            <Box borderBottomWidth="1px" borderColor="#E2E8F0" />

            <Button variant="outline" size="xs" onClick={() => {
                handleSubmit();
                setIsOpenForm(false);
                setIsOpen(true);
            }}>
                {__('Save', 'zenboards')}
            </Button>
        </Flex>
    );
};
// {
//     task_id: 12,
//     labels: [
//         { id: 1, title: 'Urgent', bg_color: '#ff0000', text_color: '#ffffff',  },
//         { id: 2, title: 'In Progress', bg_color: '#00ff00', text_color: '#000000' },
//         { id: 3, title: 'Completed', bg_color: '#0000ff', text_color: '#ffffff' }
//     ]
// }
export default LabelsFormInner;
