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
import { useSelector } from 'react-redux';

const predefinedLabels = [
  { id: 1, bg_color: '#4bce97', text_color: '#1B2533', board_id: 12, title: 'Bug' },
  { id: 2, bg_color: '#f5cd47', text_color: '#1B2533', board_id: 12, title: 'Feature' },
  { id: 3, bg_color: '#faa53d', text_color: '#1B2533', board_id: 12, title: 'Improvement' },
  { id: 4, bg_color: '#e774bb', text_color: '#1B2533', board_id: 12, title: 'Design' },
  { id: 5, bg_color: '#9f8fef', text_color: '#1B2533', board_id: 12, title: 'Research' },
  { id: 6, bg_color: '#579dff', text_color: '#1B2533', board_id: 12, title: 'Backend' },
  { id: 7, bg_color: '#60c6d2', text_color: '#1B2533', board_id: 12, title: 'Frontend' },
  { id: 8, bg_color: '#94c748', text_color: '#1B2533', board_id: 12, title: 'QA' },
  { id: 9, bg_color: '#e96868', text_color: '#1B2533', board_id: 12, title: 'Urgent' },
  { id: 10, bg_color: '#d3d3d3', text_color: '#1B2533', board_id: 12, title: 'Low Priority' },
  { id: 11, bg_color: '#6b778c', text_color: '#FFFFFF', board_id: 12, title: 'Documentation' },
  { id: 12, bg_color: '#ff8b8b', text_color: '#1B2533', board_id: 12, title: 'Critical' },
  { id: 13, bg_color: '#a382ff', text_color: '#1B2533', board_id: 12, title: 'Innovation' },
  { id: 14, bg_color: '#4dc2d1', text_color: '#1B2533', board_id: 12, title: 'Database' },
  { id: 15, bg_color: '#ffaf66', text_color: '#1B2533', board_id: 12, title: 'API' },
  { id: 16, bg_color: '#d99bff', text_color: '#1B2533', board_id: 12, title: 'UX/UI' },
  { id: 17, bg_color: '#8ed1f7', text_color: '#1B2533', board_id: 12, title: 'Mobile' },
  { id: 18, bg_color: '#5d6b8a', text_color: '#FFFFFF', board_id: 12, title: 'Security' },
  { id: 19, bg_color: '#ffd351', text_color: '#1B2533', board_id: 12, title: 'Testing' },
  { id: 20, bg_color: '#7bc86c', text_color: '#1B2533', board_id: 12, title: 'Done' }
];

const Labels = ({ cardData = {} }) => {
  const boards = useSelector((state) => state.boards);
  const currentBoard = boards.data.find((board) => board.board_id === cardData?.board_id);

  const [selectedLabels, setSelectedLabels] = useState(currentBoard?.labels || []);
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
    label.title.toLowerCase().includes(searchTerm.toLowerCase())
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
    <Flex flexDirection="column" justifyContent="center" position="relative" width="36%" gap="8px">
      <Text color="#161A1D" fontSize="14px" fontWeight="600">
        {__('Labels', 'zenboards')}
      </Text>

      {/* Selected Tags */}
      <Flex gap="8px" flexWrap="wrap">
        {selectedLabels.map((label) => (
          <Box
            key={label.id}
            bg={label.bg_color}
            color="white"
            borderRadius="md"
            width="32px"
            height="24px"
            size="sm"
            cursor="pointer"
            onClick={() => setIsOpen(!isOpen)}
          />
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
        setIsOpen={setIsOpenForm}
        setIsOpenForm={setIsOpenForm}
        dropdownRef={dropdownRef}
        cardData={cardData}
        board_colors={currentBoard?.labels || []}
      />}

    </Flex>
  );
};

export default Labels;