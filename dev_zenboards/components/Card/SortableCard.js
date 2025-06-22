
import React from 'react';
import { Box } from '@chakra-ui/react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import ColumnCard from '@ZComponents/Card/ColumnCard';

const SortableCard = ({ card, columnId }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: `card-${card.id}` });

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
        title={card.title}
        date_time={card.date_time}
        assignee={card.assignee}
        columnId={columnId}
        cardId={card.id}
      />
    </Box>
  );
};

export default SortableCard;
