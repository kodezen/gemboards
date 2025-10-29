import React, { useEffect, useState } from 'react';
import { Box } from '@chakra-ui/react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import ColumnCard from '@ZBComponents/Card/ColumnCard';
import { useDndMonitor } from '@dnd-kit/core';
import { useQuery } from '@ZBUtils/helper';
import ViewTask from '@ZBContainers/frontend/Pages/TaskView/ViewTask';

const SortableCard = ({
  card,
  columnId,
  cardIndex,
  columnIndex,
  openCardId,
  setOpenCardId,
  onCardPriorityChange,
  onCardDateChange,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ 
    id: `card-${card.id}`, 
    data: {
      type: 'card',
      sortable: {
        containerId: `Sortable-${columnId}`,
        index: cardIndex,
      },
    },
  });

  const [isOpenModal, setIsOpenModal] = useState(false);
  const [isSorting, setIsSorting] = useState(false);

  useDndMonitor({
    onDragStart: () => setIsSorting(true),
    onDragEnd: () => setIsSorting(false),
    onDragCancel: () => setIsSorting(false),
  });
  const location = useQuery();
  const task_id = Number(location.get('task_id')) ?? null;

  useEffect(() => {
    if (task_id && !isOpenModal) setIsOpenModal(task_id);
    else setIsOpenModal(false);
  }, [task_id]); 

  return (
    <Box
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        cursor: 'grab',
      }}
    >
      <ColumnCard
        taskId={card.task_id}
        cardIndex={cardIndex}
        columnIndex={columnIndex}
        title={card.title}
        date_time={card.date_time}
        assignee={card.assignee}
        columnId={columnId}
        cardId={card.id}
        openCardId={openCardId}
        setOpenCardId={setOpenCardId}
        disableAssigneeEdit={isSorting}
        priority={card.priority}
        due_date={card.due_date}
        disablePriorityEdit={isSorting}
        disableDateEdit={isSorting}
        onPriorityChange={onCardPriorityChange}
        onDateChange={onCardDateChange}
      />

      <ViewTask
        key={`task-modal-${card.id}`}
        cardIndex={cardIndex}
        columnIndex={columnIndex}
        isOpen={isOpenModal === card.task_id}
        setIsOpen={setIsOpenModal}
        card={card}
      />
    </Box>
  );
};

export default SortableCard;
