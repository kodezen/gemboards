import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Icon, Text, VStack } from '@chakra-ui/react';
import ColumnCard from '@ZComponents/Card/ColumnCard';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import './styles.scss';

// Sortable wrapper for each card
const SortableCard = ({ card, index, id }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  return (
    <Box
      cursor="grab"
      opacity={isDragging ? 0.5 : 1}
      transition={transition}
      transform={CSS.Transform.toString(transform)}
      ref={setNodeRef}
      {...attributes}
      {...listeners}
    >
      <ColumnCard
        title={card.title}
        date_time={card.date_time}
        assignee={card.assignee}
      />
    </Box>
  );
};

const BoardColumns = ({
  title = __('New Column', 'zenboards'),
  cards = [],
  columnId = null,
  setActiveCard = null,
}) => {
  const [items, setItems] = useState(cards || []);
  const [activeTask, setActiveTask] = useState(null);

  title = title.toUpperCase();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );


  const handleDragStart = (event) => {
    setActiveTask(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) {
      setActiveTask(null);
      return;
    }

    if (active.id !== over?.id) {
      const oldIndex = items.findIndex(card => card.id === active.id);
      const newIndex = items.findIndex(card => card.id === over?.id);
      setItems((items) => arrayMove(items, oldIndex, newIndex));
    }
  };

  return (
    <Box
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
        display="flex"
        justifyContent="space-between"
        alignItems="center"
      >
        <Text
          fontSize="14px"
          fontWeight="600"
          color="var(--zenboards-text-color)"
        >
          {title}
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

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        onDragStart={handleDragStart}
      >
        <SortableContext
          items={cards.map(card => `${columnId}:${card?.id}`)}
          strategy={verticalListSortingStrategy}
        >
          <VStack align="stretch" gap="12px">
            {cards.map((card, index) => (
              <SortableCard
                key={card.id}
                card={card}
                index={index}
                id={`${columnId}:${card?.id}`} // important
              />
            ))}
          </VStack>
        </SortableContext>
        <DragOverlay>
          {activeTask ? (
            <Box transform="rotate(3deg)" opacity={0.8}>
              <ColumnCard title={activeTask.title} cards={activeTask.cards} isDragging />
            </Box>
          ) : null}
        </DragOverlay>
      </DndContext>

      <Box
        display="flex"
        gap="8px"
        alignItems="center"
        minW="36px"
        minH="36px"
        cursor="pointer"
      >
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
      </Box>
    </Box>
  );
};

export default BoardColumns;