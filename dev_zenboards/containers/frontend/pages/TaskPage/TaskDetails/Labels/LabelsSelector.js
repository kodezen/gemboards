import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Checkbox, Flex, Input, Separator, Text } from '@chakra-ui/react';
import { GoPencil } from 'react-icons/go';

const LabelsSelector = ({
    setIsOpen,
    setIsOpenForm,
    dropdownRef,
    searchTerm = '',
    filteredLabels = [],
    selectedLabels = [],
    setSearchTerm= () => {},
    toggleLabel = () => {},
    setSelectedColor = () => {}
}) => {
    return (
        <Flex width="100%" top="38%" position="absolute" zIndex="9999" alignItems="center" flexDirection='column' gap="8px" padding="4px" bg="#FFF" borderRadius="md" boxShadow="md" ref={dropdownRef}>
            <Input placeholder={__('Search', 'zenboards')} size="sm" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />

            <Separator width="100%" />

            <Flex flexDirection="column" gap="8px" maxH="200px" overflowY="auto" width="100%">
                {filteredLabels.map((label) => (
                    <Flex justifyContent="space-between" alignItems="center" key={label.id} p={2} _hover={{bg: "var(--zenboards-secondary-color)"}}>
                        <Flex gap="6px" alignItems="center">
                            <Checkbox.Root
                                size="xs"
                                cursor="pointer"
                                checked={selectedLabels.some((l) => l.id === label.id)}
                                onCheckedChange={(e) => {
                                    const value = e.checked;
                                    console.log({value});
                                    toggleLabel(label.id);
                                }}
                                colorPalette="blue"
                            >
                                <Checkbox.HiddenInput />
                                <Checkbox.Control />
                            </Checkbox.Root>

                            <Box
                                borderRadius="4px"
                                boxShadow="0 0 1px 0 var(--gray-fg, #454F59) inset"
                                bg={label?.bg_color}
                                display="flex"
                                alignItems="center"
                                padding="2px 6px"
                            >
                                <Text fontSize="12px" fontWeight="400" lineHeight="16px" color={label?.text_color}>
                                    {label?.name}
                                </Text>
                            </Box>
                        </Flex>

                        <GoPencil cursor="pointer" onClick={() => {
                            setIsOpenForm(true);
                            setIsOpen(false);
                        }} />
                    </Flex>
                ))}
            </Flex>

            <Separator width="100%" />

            <Button w="full" colorPalette="blue" size="xs" onClick={() => {
                setIsOpenForm(true);
                setIsOpen(false);
                setSelectedColor(null);
            }}>
                {__('Create New Label', 'zenboards')}
            </Button>
        </Flex>
    );
};

export default LabelsSelector;
