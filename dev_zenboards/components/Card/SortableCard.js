import React, { useState } from 'react';
import { Box } from '@chakra-ui/react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useDndMonitor } from '@dnd-kit/core';
import { Formik } from 'formik';
import { useDispatch } from 'react-redux';
import { createCard, updateCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import ColumnCard from './ColumnCard';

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

    const dispatch = useDispatch();
    const [isSorting, setIsSorting] = useState(false);

    useDndMonitor({
        onDragStart: () => setIsSorting(true),
        onDragEnd: () => setIsSorting(false),
        onDragCancel: () => setIsSorting(false),
    });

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
            <Formik
                initialValues={card || {}}
                enableReinitialize
                onSubmit={(values) => {
                    const payload = {
                        id: card.id,
                        title: values.title,
                        description: values.description,
                        board_id: card.board_id,
                        column_id: card.column_id,
                        due_date: values.due_date ? values.due_date : "",
                        labels: values.labels.length === 0 ? "" : values.labels,
                        priority: values.priority,
                        sort_order: card.sort_order,
                    };

                    if (payload.id) {
                        dispatch(updateCard(payload));
                    } else {
                        dispatch(createCard(payload));
                    }
                }}
            >
                <ColumnCard
                    taskId={card.task_id}
                    cardIndex={cardIndex}
                    columnIndex={columnIndex}
                    title={card.title}
                    cardData={card}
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
            </Formik>
        </Box>
    );
};

export default SortableCard;
