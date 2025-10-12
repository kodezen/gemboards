import React, { useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, } from '@chakra-ui/react';
import LabelsFormInner from './LabelsFormInner';
import LabelsSelector from './LabelsSelector';
import { useDispatch, useSelector } from 'react-redux';
import { useClickOutside } from '@ZHooks/index';
import { updateTaskLabels } from '@ZRedux/slices/BoardSlice/TaskDetailsActions/TaskDetailsActions';

const Labels = ({ cardData = {} }) => {
  const boards = useSelector((state) => state.boards);
  const currentBoard = boards.data.find((board) => board.board_id === cardData?.board_id);

  const [selectedColor, setSelectedColor] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenForm, setIsOpenForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  const dispatch = useDispatch();

  const cardLabels = cardData?.labels || [];
  const boardLabels = currentBoard?.labels || [];

  const toggleLabel = (labelId) => {
    const isLabelSelected = cardLabels.some((l) => l.id === labelId);
    let newSelectedLabels;

    if (isLabelSelected) {
      newSelectedLabels = cardLabels.filter((l) => l.id !== labelId);
    } else {
      const labelToAdd = currentBoard?.labels?.find((l) => l.id === labelId);
      if (labelToAdd) {
        newSelectedLabels = [...cardLabels, labelToAdd];
      } else {
        newSelectedLabels = cardLabels;
      }
    }

    if (newSelectedLabels.length > 0) {
      dispatch(updateTaskLabels({
        task_id: cardData.task_id,
        payloadData: {
          id: cardData.task_id,
          zenboards_label: newSelectedLabels.map(label => label.id),
          content: cardData.description || '',
          title: cardData.title || '',
        },
        column_id: cardData.column_id,
        board_id: cardData.board_id,
      }));
    }
  };

  useClickOutside(dropdownRef, () => setIsOpen(false));

  return (
    <Flex flexDirection="column" justifyContent="center" position="relative" gap="8px" flexGrow={1}>
      <Flex alignItems="center" gap="8px" flexWrap="wrap" flexGrow={1}>
        {cardLabels.map((label) => (
          <Box
            key={label.id}
            bg={label.bg_color}
            color={label.text_color}
            borderRadius="md"
            padding="2px 8px"
            fontSize="12px"
            fontWeight="500"
            cursor="pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            {label?.name}
          </Box>
        ))}

        <Box
          // variant="outline"
          onClick={() => {
            setIsOpen(!isOpen)
          }}
          // size="xs"
          // bg="var(--zenboards-secondary-color)"
          fontSize="12px"
          fontWeight="500"
          color="#A2ADB9"
          lineHeight="16px"
          padding="8px 4px"
          flexGrow={1}
          cursor="pointer"
        >
          {/* <FiPlus /> */}{__('Add label', 'zenboards')}
        </Box>
      </Flex>

      {isOpen && (
        <LabelsSelector
          setIsOpen={setIsOpen}
          setIsOpenForm={setIsOpenForm}
          setSelectedColor={setSelectedColor}
          searchTerm={searchTerm}
          boardLabels={boardLabels}
          cardLabels={cardLabels}
          setSearchTerm={setSearchTerm}
          toggleLabel={toggleLabel}
          dropdownRef={dropdownRef}
        />
      )}

      {isOpenForm && (
        <LabelsFormInner
          isOpen={isOpenForm}
          setIsOpen={setIsOpen}
          setIsOpenForm={setIsOpenForm}
          dropdownRef={dropdownRef}
          cardData={cardData}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          boardLabels={boardLabels}
          toggleLabel={toggleLabel}
        />
      )}
    </Flex>
  );
};

export default Labels;
