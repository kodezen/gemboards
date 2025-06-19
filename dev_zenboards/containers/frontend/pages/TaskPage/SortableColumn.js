import React, { useState } from 'react';
import { Box, Button, Input, Text, Wrap } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import SortableCard from '@ZComponents/Card/SortableCard';
import { useFormikContext } from 'formik';
import ZMenu from '@ZComponents/Menu';
import { useDispatch } from 'react-redux';

const SortableColumn = ({
  column,
  columns,
  setColumns,
  setCurrentColumnId
}) => {
  const { values, setFieldValue, isSubmitting, handleSubmit } = useFormikContext();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: column.id });
  const [openTaskInput, setOpenTaskInput] = useState(false);

  const dispatch = useDispatch();

  const handleCardReorder = (newCards) => {
    const updatedColumns = columns.map((col) =>
      col.id === column.id ? { ...col, cards: newCards } : col
    );
    setColumns(updatedColumns);
  };

  const handleDeleteColumn = () => {
    const updatedColumns = columns.filter((col) => col.id !== column.id);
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

          <ZMenu
          items={[
            {
              label: __('Update', 'zenboards'),
              value: 'update',
              styles: {
                fontWeight: '600',
              },
              onClick: () => {

              },
            },
            {
              label: __('Delete', 'zenboards'),
              value: 'delete',
              styles: {
                color: 'fg.error',
                fontWeight: '600',
                _hover: {
                  bg: 'bg.error',
                  color: 'fg.error',
                },
              },
              onClick: () => {
                // const updatedColumns = columns.filter(
                //   (col) => col.id !== column.id
                // );
                // setColumns(updatedColumns);
              },
            },
          ]}   
          />

          <Box
            cursor="pointer"
            as="svg"
            viewBox="0 0 24 24"
            boxSize="24px"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            color="var(--zenboards-text-color)"
            onClick={(e) => {
              setOpenTaskInput(true);
            }}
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
