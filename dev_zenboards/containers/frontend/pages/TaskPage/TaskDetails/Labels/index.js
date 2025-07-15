import React, { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import {
  Box,
  Button,
  Text,
  Flex,
} from '@chakra-ui/react';
import { FiPlus } from "react-icons/fi";
import LabelsFormInner from './LabelsFormInner';
import LabelsSelector from './LabelsSelector';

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

      {isOpen && <LabelsSelector
        setIsOpen={setIsOpen}
        setIsOpenForm={setIsOpenForm}
        searchTerm={searchTerm}
        filteredLabels={filteredLabels}
        selectedLabels={selectedLabels}
        setSearchTerm={setSearchTerm}
        toggleLabel={toggleLabel}
        dropdownRef={dropdownRef}
      />}

      {isOpenForm && <LabelsFormInner isOpen={isOpenForm} setIsOpen={setIsOpenForm} />}

    </Flex>
  );
};

export default Labels;