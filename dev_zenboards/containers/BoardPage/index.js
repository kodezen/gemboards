import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Text } from '@chakra-ui/react';
import BoardColumns from '@ZComponents/BoardColumns';
import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, horizontalListSortingStrategy, rectSortingStrategy, rectSwappingStrategy, SortableContext, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import './styles.scss';
import ColumnCard from '@ZComponents/Card/ColumnCard';

const BoardsColumns = [
  {
    id: 'column_1',
    title: __("To Do", "zenboards"),
    cards: [
      {
        id: 'card_1',
        title: __("Task 1", "zenboards"),
        date_time: {
          startDate: "2021-01-01",
          endDate: "2021-01-05",
          time: "23:40",
        },
        assignee: __("John Doe", "zenboards"),
      },
      {
        id: 'card_2',
        title: __("Task 2", "zenboards"),
        date_time: {
          startDate: "2021-01-03",
          endDate: "2021-01-07",
          time: "16:20",
        },
        assignee: __("John Doe", "zenboards"),
      },
      {
        id: 'card_3',
        title: __("Task 3", "zenboards"),
        date_time: {
          startDate: "2021-01-02",
          endDate: "2021-01-08",
          time: "22:40",
        },
        assignee: __("John Doe", "zenboards"),
      },
    ],
  },
  {
    id: 'column_2',
    title: __("In Progress", "zenboards"),
    cards: [
      {
        id: 'card_4',
        title: __("Task 1", "zenboards"),
        date_time: {
          startDate: "2021-01-04",
          endDate: "2021-01-10",
          time: "16:55",
        },
        assignee: __("John Doe", "zenboards"),
      },
    ],
  },
  {
    id: 'column_3',
    title: __("Done", "zenboards"),
    cards: [],
  },
];

const SortableBoardColumns = ({ columns }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: columns.id });
  return (
    <Box
      cursor="grab"
      {...attributes}
      {...listeners}
      ref={setNodeRef}
      transform={CSS.Transform.toString(transform)}
      transition={transition}
      opacity={isDragging ? 0.5 : 1}
    >
      <BoardColumns title={columns.title} cards={columns.cards} />
    </Box>
  );
};
const BoardPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [columns, setColumns] = useState(BoardsColumns || []);
  const [activeTask, setActiveTask] = useState(null);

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
      const oldIndex = columns.findIndex(column => column.id === active.id);
      const newIndex = columns.findIndex(column => column.id === over?.id);
      setColumns((items) => arrayMove(items, oldIndex, newIndex));
    }
  };

  return (
    <Box
      px="2"
      padding="12px"
      display="flex"
      gap="12px"
      alignItems="flex-start"
      bg="#ffffff"
      minH="100vh"
      w="100%"
    >
      <DndContext sensors={sensors} onDragEnd={handleDragEnd} onDragStart={handleDragStart}>
        <SortableContext items={columns} strategy={horizontalListSortingStrategy}>
          {columns.map((column, index) => (
            <SortableBoardColumns key={index} columns={column} />
          ))}
        </SortableContext>

        <DragOverlay>
          {activeTask ? (
            <Box transform="rotate(3deg)" opacity={0.8}>
              <BoardColumns title={activeTask.title} cards={activeTask.cards} isDragging/>
            </Box>
          ) : null}
        </DragOverlay>
      </DndContext>

      <Box
        cursor="pointer"
        display="flex"
        gap="8px"
        alignItems="center"
        justifyContent="center"
        bg="#F6F7F8"
        borderRadius="4px"
        border="1px solid"
        borderColor="gray.200"
        p="2px"
        width="200px"
      >
        <Box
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
          {__('Add Another State', 'zenboards')}
        </Text>

      </Box>
    </Box>
  );
};

export default BoardPage;