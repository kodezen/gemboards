import React, { useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import {
  Box,
  Button,
  Flex,
} from '@chakra-ui/react';
import { FiPlus } from "react-icons/fi";
import LabelsFormInner from './LabelsFormInner';
import LabelsSelector from './LabelsSelector';
import { useSelector } from 'react-redux';
import { useClickOutside } from '@ZBHooks/index';

const Labels = ({ cardData = {} }) => {
  const boards = useSelector((state) => state.boards);
  const currentBoard = boards.data.find((board) => board.board_id === cardData?.board_id);

  const [selectedLabels, setSelectedLabels] = useState(cardData?.labels || []);
  const [allLabels, setAllLabels] = useState(currentBoard?.labels || []); // Track all available labels
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenForm, setIsOpenForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  const toggleLabel = (labelId) => {
    setSelectedLabels((prev) =>
      prev.some((l) => l.id === labelId)
        ? prev.filter((l) => l.id !== labelId)
        : [...prev, allLabels.find((l) => l.id === labelId)]
    );
  };

  const handleCreateLabel = (newLabel) => {
    setAllLabels((prev) => [...prev, newLabel]);
    
    setSelectedLabels((prev) => [...prev, newLabel]);
  };

  const filteredLabels = allLabels?.filter((label) =>
    label.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useClickOutside(dropdownRef, () => {
    setIsOpen(false);
    setIsOpenForm(false);
  });

  return (
    <Flex flexDirection="column" justifyContent="center" position="relative" width="100%" gap="8px">
      <Flex gap="8px" flexWrap="wrap">
        {selectedLabels.map((label) => (
          <Box
            key={label.id}
            bg={label.bg_color}
            color={label.text_color}
            borderRadius="md"
            lineHeight="16px"
            padding="8px 4px"
            fontSize="12px"
            fontWeight="500"
            cursor="pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            {label.title}
          </Box>
        ))}

        <Box
          onClick={() => {setIsOpen(!isOpen)}}
          bg="var(--zenboards-secondary-color)"
          fontSize="12px"
          fontWeight="500"
          color="#A2ADB9"
          lineHeight="16px"
          padding="8px 4px"
          flexGrow={1}
          cursor="pointer"
        >
          {__('Add label', 'zenboards')}
        </Box>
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

      {isOpenForm && <LabelsFormInner
        isOpen={isOpenForm}
        setIsOpen={setIsOpen}
        setIsOpenForm={setIsOpenForm}
        dropdownRef={dropdownRef}
        cardData={cardData}
        board_colors={currentBoard?.labels || []}
        onCreateLabel={handleCreateLabel}
      />}

    </Flex>
  );
};

export default Labels;
