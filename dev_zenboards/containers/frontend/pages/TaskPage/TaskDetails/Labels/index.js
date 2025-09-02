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
import { useDispatch, useSelector } from 'react-redux';
import { useClickOutside } from '@ZHooks/index';
import { deleteLabels, setLabels } from '@ZRedux/slices/BoardSlice/TaskDetailsActions/TaskDetailsActions';

const Labels = ({ cardData = {} }) => {
  const boards = useSelector((state) => state.boards);
  const currentBoard = boards.data.find((board) => board.board_id === cardData?.board_id);

  const [selectedLabels, setSelectedLabels] = useState(cardData?.labels ?? []);
  const [selectedColor, setSelectedColor] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenForm, setIsOpenForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  const dispatch = useDispatch();

  const toggleLabel = (labelId) => {
    setSelectedLabels((prev) => {
      const isLabelSelected = prev.some((l) => l.id === labelId);
      let newSelectedLabels;

      if (isLabelSelected) {
        newSelectedLabels = prev.filter((l) => l.id !== labelId);
      } else {
        const labelToAdd = currentBoard?.labels?.find((l) => l.id === labelId);
        if (labelToAdd) {
          newSelectedLabels = [...prev, labelToAdd];
        } else {
          newSelectedLabels = prev; // No change if label not found
        }
      };

      const addedLabels = newSelectedLabels.filter(
        newLabel => !prev.some(prevLabel => prevLabel.id === newLabel.id)
      );

      const removedLabels = prev.filter(
        prevLabel => !newSelectedLabels.some(newLabel => newLabel.id === prevLabel.id)
      );

      if (removedLabels.length > 0) {
        removedLabels.forEach(element => {
          dispatch(deleteLabels({
            term_id: element.id,
            board_id: cardData.board_id,
            column_id: cardData.column_id,
            task_id: cardData.task_id
          }));
        });
      }

      if (addedLabels.length > 0) {
        addedLabels.forEach(element => {
          dispatch(setLabels({
            task_id: cardData.task_id,
            name: currentBoard?.labels?.find((l) => l.id === element.id)?.name,
            meta : {
              bg_color: currentBoard?.labels?.find((l) => l.id === element.id)?.bg_color,
              text_color: currentBoard?.labels?.find((l) => l.id === element.id)?.text_color,
            },
            column_id: cardData.column_id,
            board_id: cardData.board_id,
          }));
        });
      }

      return newSelectedLabels;
    });
  };

  const handleCreateLabel = (newLabel) => {
    setSelectedLabels((prev) => [...prev, newLabel]);
  };

  useClickOutside(dropdownRef, () => setIsOpen(false));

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
            {label.name}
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
        setSelectedColor={setSelectedColor}
        searchTerm={searchTerm}
        filteredLabels={currentBoard?.labels ?? []}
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
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
        board_colors={currentBoard?.labels ?? []}
      />}

    </Flex>
  );
};

export default Labels;
