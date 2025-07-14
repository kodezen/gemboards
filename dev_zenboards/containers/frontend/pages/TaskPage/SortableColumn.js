import React, { useEffect, useState } from 'react';
import { Box, Button, Editable, EditableInput, EditablePreview, IconButton, Input, Text, useEditable, useEditableContext, Wrap } from '@chakra-ui/react';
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
import { deleteColumn } from '@ZRedux/slices/BoardSlice/columns/columns';
import { generateSlug } from '@ZUtils/helper';
import { CheckMarkIcon, CrossIcon, TrashIcon } from '../../../../../assets/StaticIcons';

const SortableColumn = ({
  index: columnIndex,
  column,
  columns,
  setColumns,
  setCurrentColumnId,
  openCardId,
  setOpenCardId,
}) => {
  const { values, setFieldValue, isSubmitting, handleSubmit } = useFormikContext();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: `column-${column.id}` });
  const [openTaskInput, setOpenTaskInput] = useState(false);
  const [isValueChanged, setIsValueChanged] = useState(true);
  const [editableValue, setEditableValue] = useState(column?.title ?? column?.res?.title);

  const dispatch = useDispatch();

  const handleCardReorder = (newCards) => {
    const updatedColumns = columns.map((col) =>
      col.id === column.id ? { ...col, cards: newCards } : col
    );
    setColumns(updatedColumns);
  };

  const handleDeleteColumn = (column_id) => {
    dispatch(deleteColumn({ column_id, board_id: values.board_id }));
  };

  return (
    <Box
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
      }}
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

        <Editable.Root
          value={editableValue}
          onValueChange={(e) => {
            setEditableValue(e.value);
            setIsValueChanged(false);
            setFieldValue('column_id', column?.id ?? column.res.id);
            setFieldValue('column_title', e.value);
            setFieldValue('column_slug', generateSlug(e.value));
            setFieldValue('sort_order', column?.sort_order ?? column.res.sort_order);
          }}
          placeholder="Click to edit"
          fontSize="14px"
          fontWeight="600"
          color="var(--zenboards-text-color)"
        >
          <EditablePreview />
          <Editable.Input width="70%" minHeight="unset" outline="1px solid var(--zenboards-primary-color)" />
          <Editable.Control>
            <Editable.CancelTrigger asChild>
              <IconButton variant="outline" padding="4px" height="unset" minWidth="unset">
                <CrossIcon />
              </IconButton>
            </Editable.CancelTrigger>
            <Editable.SubmitTrigger asChild>
              <IconButton
                variant="outline"
                padding="4px"
                height="unset" 
                minWidth="unset"
                onClick={() => { handleSubmit(); }}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                loading={isSubmitting}
                disabled={isValueChanged}
              >
                <CheckMarkIcon />
              </IconButton>
            </Editable.SubmitTrigger>
          </Editable.Control>
        </Editable.Root>


        <Box display="flex" gap="8px" alignItems="center">

          <ZMenu
            items={[
              {
                label: __('Delete', 'zenboards'),
                value: 'delete',
                icon: <TrashIcon />,
                styles: {
                  color: 'fg.error',
                  fontWeight: '600',
                  _hover: {
                    bg: 'bg.error',
                    color: 'fg.error',
                  },
                },
                onClick: () => handleDeleteColumn(column?.id),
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
      {column?.cards &&
        <SortableContext
          key={`${column?.sort_order}-${column?.cards?.length ?? 0}`} // key changes when cards are added
          items={column?.cards?.map(card => `card-${card?.id}`)}
          strategy={verticalListSortingStrategy}
        >
          {column?.cards?.length > 0 && column?.cards?.map((card, cardIndex) => (
            <SortableCard
              key={card?.sort_order}
              card={card}
              columnId={column?.id}
              columnIndex={columnIndex}
              cardIndex={cardIndex}
              cards={column?.cards ?? []}
              onReorder={handleCardReorder}
              openCardId={openCardId}
              setOpenCardId={setOpenCardId}
            />
          ))}
        </SortableContext>
      }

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
            onChange={(e) => {
              const value = e.target.value;

              setCurrentColumnId(column?.id);
              setFieldValue('card_title', value);
              setFieldValue('card_slug', generateSlug(value));
              setFieldValue('column_id', column?.id);
            }}
          />
          <Box
            display="flex"
            alignItems="center"
            gap="8px"
          >
            <Button variant="solid" size="xs" bg="var(--zenboards-primary-color)" color="#FFF" loading={isSubmitting} disabled={isSubmitting || !values?.card_title} onClick={handleSubmit}>{__('Save', 'zenboards')}</Button>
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