
import React, { useState } from 'react';
import { Box } from '@chakra-ui/react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import ColumnCard from '@ZComponents/Card/ColumnCard';
import TaskModal from '@ZContainers/frontend/pages/TaskPage/TaskDetails/TaskModal';
import { useDndMonitor } from '@dnd-kit/core';
import { useQuery } from '@ZUtils/helper';

const SortableCard = ({ card, columnId, cardIndex, columnIndex, openCardId, setOpenCardId }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: `card-${card.id}` });

  const [isOpenModal, setIsOpenModal] = useState(false);
  const [isSorting, setIsSorting] = useState(false);

  useDndMonitor({
    onDragStart: () => setIsSorting(true),
    onDragEnd: () => setIsSorting(false),
    onDragCancel: () => setIsSorting(false),
  });
  const location = useQuery();
  const task_id = location.get('task_id') ?? null;

  React.useEffect(()=>{
    if (task_id) setIsOpenModal(true);
    else setIsOpenModal(false);
  },[task_id])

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
      />
      <TaskModal
        key={`task-modal-${card.id}`}
        cardIndex={cardIndex}
        columnIndex={columnIndex}
        isOpen={isOpenModal}
        setIsOpen={setIsOpenModal}
        card={card}
      />
    </Box>
  );
};

export default SortableCard;
