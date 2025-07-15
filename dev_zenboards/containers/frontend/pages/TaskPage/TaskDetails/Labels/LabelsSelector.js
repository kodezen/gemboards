import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Checkbox, Flex, Input, Text } from '@chakra-ui/react';
import { AiOutlineEdit } from 'react-icons/ai';

const LabelsSelector = ({
    isOpen,
    setIsOpen,
    setIsOpenForm,
    dropdownRef,
    searchTerm = '',
    filteredLabels = [],
    selectedLabels = [],
    setSearchTerm= () => {},
    toggleLabel = () => {},
}) => {
    return (
        <Flex width="100%" top="translateY(100%)" position="absolute" zIndex="9999" alignItems="center" flexDirection='column' gap="8px" padding="12px" bg="white" borderRadius="md" boxShadow="md" ref={dropdownRef}>
            <Text color="#161A1D" fontSize="14px" fontWeight="600">
                {__('Add Labels', 'zenboards')}
            </Text>

            <Input placeholder={__('Search Labels', 'zenboards')} size="sm" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />

            <Flex flexDirection="column" gap="8px" maxH="200px" overflowY="auto" width="100%">
                {filteredLabels.map((label) => (
                    <Flex alignItems="center" key={label.id} gap="8px">
                        <Checkbox.Root
                            cursor="pointer"
                            checked={selectedLabels.some((l) => l.id === label.id)}
                            onCheckedChange={() => toggleLabel(label.id)}
                            colorPalette="blue"
                        >
                            <Checkbox.HiddenInput />
                            <Checkbox.Control />
                        </Checkbox.Root>

                        <Box flex="1" h="8" borderRadius="md" bg={label.bg_color} height="24px" />
                        <AiOutlineEdit cursor="pointer" />
                    </Flex>
                ))}
            </Flex>

            <Button w="full" colorPalette="blue" size="sm" onClick={() =>{
                setIsOpenForm(true);
                setIsOpen(false);
            }}>
                {__('Add New Label', 'zenboards')}
            </Button>
        </Flex>
    );
};

export default LabelsSelector;