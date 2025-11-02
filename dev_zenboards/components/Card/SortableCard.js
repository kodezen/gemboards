import React, { useEffect, useState } from 'react';
import { Box, Icon, IconButton } from '@chakra-ui/react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useDndMonitor } from '@dnd-kit/core';
import { API, makeRequest, namespace, useQuery } from '@ZBUtils/helper';
import ColumnCard from '@ZBComponents/Card/ColumnCard';
// import ViewTask from '@ZBContainers/frontend/Pages/TaskView/ViewTask';
import { RxDragHandleDots2 } from 'react-icons/rx'; // drag handle icon
import ViewTask from '@ZBContainers/frontend/Pages/TaskViewCopy.js/ViewTaskDrawer';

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
  // Initialize useSortable with proper data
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
  const [cardData, setCardData] = useState(false);
  // console.log({card,
  // columnId,
  // cardIndex,
  // columnIndex,
  // openCardId,
  // setOpenCardId,
  // onCardPriorityChange,
  // onCardDateChange, isOpenModal})

  // Monitor DnD state for UI disablement
  useDndMonitor({
    onDragStart: () => setIsSorting(true),
    onDragEnd: () => setIsSorting(false),
    onDragCancel: () => setIsSorting(false),
  });

  const location = useQuery();
  const task_id = Number(location.get('task_id')) ?? null;

  useEffect(() => {
    if (task_id) {
      // Only open if not already open
      if (Number(isOpenModal) !== Number(task_id)) {
        setIsOpenModal(task_id);
      }
    } else if (isOpenModal) {
      setIsOpenModal(false);
    }
  }, [task_id, isOpenModal]);

  useEffect(() => {
    if(Number(card?.task_id) === Number(task_id)) {
      // makeRequest('get_card', {
      //   card_id: card?.id
      // }).then(res => {
      //   console.log({res})
      // }) 
      API.get(namespace + 'cards/' +card?.id).then(res => {
        console.log({res})
      }) 
    }
  }, [task_id]);


  return (
    <Box
      ref={setNodeRef}
      {...attributes}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.6 : 1,
        cursor: isDragging ? 'grabbing' : 'default',
        position: 'relative',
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
        listeners={listeners}
      />

      {/* Card details modal */}
      <ViewTask
        key={`task-modal-${card.id}`}
        cardIndex={cardIndex}
        columnIndex={columnIndex}
        isOpen={Number(isOpenModal) === Number(card.task_id)}
        setIsOpen={setIsOpenModal}
        card={card}
      />
    </Box>
  );
};

export default SortableCard;
