import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  IconButton,
  Input,
  Menu,
  MenuButton,
  MenuList,
  Stack,
  Text,
  HStack,
  Tag,
  TagLabel,
  VStack,
  Flex,
  Portal,
  TagRoot,
} from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { FiPlus } from "react-icons/fi";
import { AiOutlineEdit } from "react-icons/ai";

const predefinedLabels = [
  { id: 1, name: 'Green', color: '#34D399' },
  { id: 2, name: 'Yellow', color: '#FBBF24' },
  { id: 3, name: 'Orange', color: '#FB923C' },
  { id: 4, name: 'Red', color: '#F87171' },
  { id: 5, name: 'Purple', color: '#A78BFA' },
];

const Labels = ({ cardData = {} }) => {
  const [selectedLabels, setSelectedLabels] = useState(predefinedLabels);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenForm, setIsOpenForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  const toggleLabel = (labelId) => {
    setSelectedLabels((prev) =>
      prev.some((l) => l.id === labelId)
        ? prev.filter((l) => l.id !== labelId)
        : [...prev, predefinedLabels.find((l) => l.id === labelId)]
    );
  };

  const filteredLabels = predefinedLabels.filter((label) =>
    label.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <Flex flexDirection="column" justifyContent="center" position="relative">
      <Text color="#161A1D" fontSize="14px" fontWeight="600">
        {__('Labels', 'zenboards')}
      </Text>

      {/* Selected Tags */}
      <Flex gap="4px" mb={3}>
        {selectedLabels.map((label) => (
          <Box
            key={label.id}
            bg={label.color}
            color="white"
            borderRadius="md"
            width="32px"
            height="24px"
            size="sm"
            cursor="pointer"
            onClick={() => setIsOpen(!isOpen)}
          />
        ))}
        <Button variant="ghost" onClick={() => setIsOpen(!isOpen)} size="xs">
          <FiPlus />
        </Button>
      </Flex>

      {isOpen && (
        <Flex top="60px" position="absolute" zIndex="9999" alignItems="center" flexDirection='column' gap="8px" padding="12px" bg="white" borderRadius="md" boxShadow="md" ref={dropdownRef}>
          <Text color="#161A1D" fontSize="14px" fontWeight="600">
            {__('Add Labels', 'zenboards')}
          </Text>

          <Input placeholder={__('Search Labels', 'zenboards')} size="sm" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}/>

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

                <Box flex="1" h="8" borderRadius="md" bg={label.color} height="24px" />
                <AiOutlineEdit cursor="pointer" />
              </Flex>
            ))}
          </Flex>

          <Button w="full" colorPalette="blue" size="sm" >
            {__('Add New Label', 'zenboards')}
          </Button>
        </Flex>
      )}

    </Flex>
  );
};

export default Labels;