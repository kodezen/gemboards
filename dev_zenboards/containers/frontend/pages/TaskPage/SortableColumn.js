import React, { useState } from 'react';
import { Box, Button, Input, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import SortableCard from '@ZComponents/Card/SortableCard';
import { useFormikContext } from 'formik';

const SortableColumn = ({
  column,
  columns,
  setColumns,
  setCurrentColumnId
}) => {
  const { values, setFieldValue, isSubmitting, handleSubmit } = useFormikContext();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: column.id });
  const [openTaskInput, setOpenTaskInput] = useState(false);

  const handleCardReorder = (newCards) => {
    const updatedColumns = columns.map((col) =>
      col.id === column.id ? { ...col, cards: newCards } : col
    );
    setColumns(updatedColumns);
  };

  return (
    <Box
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
      }}
      border="1px solid"
      borderColor="gray.200"
      borderRadius="md"
      p="12px"
      display="flex"
      flexDirection="column"
      gap="8px"
      width="256px"
      bg="#F6F7F8"
    >
      <Box
        {...attributes}
        {...listeners}
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        cursor="grab"
      >
        <Text
          fontSize="14px"
          fontWeight="600"
          color="var(--zenboards-text-color)"
        >
          {column.title}
        </Text>
        <Box display="flex" gap="8px" alignItems="center">
          <Box
            cursor="pointer"
            as="svg"
            viewBox="0 0 32.055 32.055"
            boxSize="10px"
            fill="currentColor"
            color="var(--zenboards-text-color)"
          >
            <path d="M3.968,12.061C1.775,12.061,0,13.835,0,16.027c0,2.192,1.773,3.967,3.968,3.967c2.189,0,3.966-1.772,3.966-3.967C7.934,13.835,6.157,12.061,3.968,12.061z M16.233,12.061c-2.188,0-3.968,1.773-3.968,3.965c0,2.192,1.778,3.967,3.968,3.967s3.97-1.772,3.97-3.967C20.201,13.835,18.423,12.061,16.233,12.061z M28.09,12.061c-2.192,0-3.969,1.774-3.969,3.967c0,2.19,1.774,3.965,3.969,3.965c2.188,0,3.965-1.772,3.965-3.965S30.278,12.061,28.09,12.061z" />

          </Box>
          <Box
            cursor="pointer"
            as="svg"
            viewBox="0 0 24 24"
            boxSize="24px"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            color="var(--zenboards-text-color)"
          >
            <path d="M6 12H18" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M12 18V6" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </Box>
        </Box>
      </Box>

      <SortableContext
        key={`${column.id}-${column.cards?.length ?? 0}`} // key changes when cards are added
        items={column.cards?.map((card) => card.id) ?? []}
        strategy={verticalListSortingStrategy}
      >
        {(column.cards ?? []).map((card) => (
          <SortableCard
            key={card.id}
            card={card}
            cards={column.cards ?? []}
            onReorder={handleCardReorder}
          />
        ))}
      </SortableContext>


      <Box
        display="flex"
        gap="8px"
        alignItems="center"
        width="100%"
        cursor="pointer"
        bg="transparent"
        onClick={(e) => {
          setOpenTaskInput(true);
        }}
      >
        {openTaskInput ? <Box
          display="flex"
          flexDirection="column"
          width="100%"
          gap="8px"
          alignItems="start"
        >
          <Input
            width="100%"
            bg="#FFF"
            name='card_title'
            placeholder="Enter task name"
            onChange={() => {
              setCurrentColumnId(column.id);
            }}
            onBlur={(e) => {
              setFieldValue('card_title', e.target.value)
            }} />
          <Box
            display="flex"
            alignItems="center"
            gap="8px"
          >
            <Button variant="solid" size="xs" bg="var(--zenboards-primary-color)" color="#FFF" loading={isSubmitting} disabled={isSubmitting} onClick={handleSubmit}>{__('Save', 'zenboards')}</Button>
            <Button variant="solid" size="xs" onClick={(e) => { e.stopPropagation(); setOpenTaskInput(false); }}>{__('Close', 'zenboards')}</Button>
          </Box>
        </Box> :
          <>
            <Box
              cursor="pointer"
              as="svg"
              viewBox="0 0 24 24"
              boxSize="32px"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              color="var(--zenboards-text-color)"
            >
              <path d="M6 12H18" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M12 18V6" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </Box>
            <Text
              fontSize="14px"
              fontWeight="600"
              color="var(--zenboards-text-color)"
            >
              {__('Add Task', 'zenboards')}
            </Text>
          </>
        }
      </Box>
    </Box>
  );
};

export default SortableColumn;
