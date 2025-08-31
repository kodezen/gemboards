import React, { useEffect, useRef, useState } from 'react';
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

const predefinedLabels = [
  { id: 1, bg_color: '#e8f5e8', text_color: '#4bce97', board_id: 12, title: 'Bug' },
  { id: 2, bg_color: '#fef7e0', text_color: '#f5cd47', board_id: 12, title: 'Feature' },
  { id: 3, bg_color: '#fef2e8', text_color: '#faa53d', board_id: 12, title: 'Improvement' },
  { id: 4, bg_color: '#fdeef7', text_color: '#e774bb', board_id: 12, title: 'Design' },
  { id: 5, bg_color: '#f7f2ff', text_color: '#9f8fef', board_id: 12, title: 'Research' },
  { id: 6, bg_color: '#e8f4ff', text_color: '#579dff', board_id: 12, title: 'Backend' },
  { id: 7, bg_color: '#e8f7f9', text_color: '#60c6d2', board_id: 12, title: 'Frontend' },
  { id: 8, bg_color: '#f1f8e8', text_color: '#94c748', board_id: 12, title: 'QA' },
  { id: 9, bg_color: '#fdeaea', text_color: '#e96868', board_id: 12, title: 'Urgent' },
  { id: 10, bg_color: '#f5f5f5', text_color: '#d3d3d3', board_id: 12, title: 'Low Priority' },
  { id: 11, bg_color: '#eff0f2', text_color: '#6b778c', board_id: 12, title: 'Documentation' },
  { id: 12, bg_color: '#ffefef', text_color: '#ff8b8b', board_id: 12, title: 'Critical' },
  { id: 13, bg_color: '#f3efff', text_color: '#a382ff', board_id: 12, title: 'Innovation' },
  { id: 14, bg_color: '#e8f7f9', text_color: '#4dc2d1', board_id: 12, title: 'Database' },
  { id: 15, bg_color: '#fff2e8', text_color: '#ffaf66', board_id: 12, title: 'API' },
  { id: 16, bg_color: '#f8f2ff', text_color: '#d99bff', board_id: 12, title: 'UX/UI' },
  { id: 17, bg_color: '#f0f9fe', text_color: '#8ed1f7', board_id: 12, title: 'Mobile' },
  { id: 18, bg_color: '#eff0f2', text_color: '#5d6b8a', board_id: 12, title: 'Security' },
  { id: 19, bg_color: '#fff8e1', text_color: '#ffd351', board_id: 12, title: 'Testing' },
  { id: 20, bg_color: '#f0f8ee', text_color: '#7bc86c', board_id: 12, title: 'Done' }
];

const Labels = ({ cardData = {} }) => {
  const boards = useSelector((state) => state.boards);
  const currentBoard = boards.data.find((board) => board.board_id === cardData?.board_id);

  const [selectedLabels, setSelectedLabels] = useState(currentBoard?.labels || []);
  const [allLabels, setAllLabels] = useState(predefinedLabels); // Track all available labels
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

  const filteredLabels = allLabels.filter((label) =>
    label.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
        setIsOpenForm(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <Flex flexDirection="column" justifyContent="center" position="relative" width="36%" gap="8px">
      <Flex gap="8px" flexWrap="wrap">
        {selectedLabels.map((label) => (
          <Box
            key={label.id}
            bg={label.bg_color}
            color={label.text_color}
            borderRadius="md"
            px="8px"
            py="2px"
            fontSize="12px"
            fontWeight="500"
            cursor="pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            {label.title}
          </Box>
        ))}
        <Button variant="outline" onClick={() => {
          setIsOpen(!isOpen)
        }} size="xs">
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
