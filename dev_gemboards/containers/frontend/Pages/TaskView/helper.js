import { arrayMove } from "@dnd-kit/sortable";
import { createCard, moveCard, sortCardOrder, updateCard } from "@GemBoardsRedux/slices/BoardSlice/cards/cards";
import { createColumn, sortColumn, updateColumn } from "@GemBoardsRedux/slices/BoardSlice/columns/columns";
import { addTaskComment } from "@GemBoardsRedux/slices/BoardSlice/comments/comments";
import { setTaskPriority } from "@GemBoardsRedux/slices/BoardSlice/TaskDetailsActions/TaskDetailsActions";
import { current_user_id } from "@GemBoardsUtils/helper";

export const getBoardInitialValue = (boardId = null, data = null) => {
  if (boardId && data) {
    const board = data.find((item) => parseInt(item?.board_id) === parseInt(boardId));
    return board ? JSON.parse(JSON.stringify(board)) : null;
  }
  return {
    board_title: '',
    board_slug: '',
    board_type: '',
    description: '',
    owner_id: current_user_id,
    columns: [],
  }
}

export function areAllKeysFilled(obj) {
  if (!obj || typeof obj !== 'object') return false;
  return ['startDate', 'endDate', 'time'].every(
    (key) => obj[key] !== undefined && obj[key] !== null && obj[key] !== ''
  );
}

export const getUpdatedValues = (values, columns) => {
  let taskFromValues, taskFromRedux;
  for (const column of values.columns) {
    const foundCard = column.cards.find(card => card.task_id === values.task_id);
    if (foundCard) {
      taskFromValues = foundCard;
      break;
    }
  }

  for (const column of columns) {
    const foundCard = column.cards.find(card => card.task_id === values.task_id);
    if (foundCard) {
      taskFromRedux = foundCard;
      break;
    }
  }

  // Compare and get updated fields
  const updatedTask = {};
  if (taskFromValues && taskFromRedux) {
    for (const key in taskFromValues) {
      const valueFromValues = taskFromValues[key];
      const valueFromRedux = taskFromRedux[key];

      // Handle object/array comparison deeply if needed
      const isEqual = JSON.stringify(valueFromValues) === JSON.stringify(valueFromRedux);
      if (!isEqual) {
        updatedTask[key] = valueFromValues;
      }
    }
  }

  return updatedTask
}

// submit handler functions
export const handleAddTaskComment = (dispatch, values, setSubmitting, resetForm) => {
  const newCommentData = {
    task_id: values.task_id,
    comment: values.comment,
    column_id: values.column_id,
    board_id: values.board_id
  };

  dispatch(addTaskComment(newCommentData)).finally(() => {
    resetForm({ values: { comment: '' } });
    setSubmitting(false);
  })
}

export const handleMoveCards = async (
  dispatch,
  setColumns,
  values,
  resetForm,
  setSubmitting,
  moveableCard,
  destinationColumn,
  currentColumn,
  urlBoardId,
  columns
) => {
  try {
    // 1. Move card in backend
    await dispatch(moveCard({
      column_id: destinationColumn.id,
      card_id: moveableCard.id,
      board_id: parseInt(urlBoardId),
    }));

    // 2. Update local state: remove from old column, add to destination
    const newColumns = columns.map(column => {
      if (column.id === currentColumn.id) {
        return { ...column, cards: column.cards.filter(card => card.id !== moveableCard.id), };
      }
      if (column.id === destinationColumn.id) {
        return { ...column, cards: [...column.cards, { ...moveableCard, column_id: destinationColumn.id }], };
      }
      return column;
    });

    // 3. Resort destination column
    const destColumn = newColumns.find(col => col.id === destinationColumn.id);
    const updatedCards = destColumn.cards.filter(card => card.id !== moveableCard.id);
    const targetPos = parseInt(values?.move_task.position);

    // Insert the card at the target position (1-based index)
    updatedCards.splice(targetPos - 1, 0, moveableCard);

    // 4. Create payload for sorting
    const sortedPayload = updatedCards.map((card, index) => ({ card_id: card.id, sort_order: index + 1, }));

    // 5. Update backend with new order
    const { meta: { arg } } = await dispatch(sortCardOrder({ column_id: destinationColumn.id, cards: sortedPayload, board_id: parseInt(urlBoardId), }));

    const columnId = parseInt(arg.column_id);
    const targetColumn = newColumns.find(col => col.id === columnId);

    const isColumnEmpty = targetColumn.cards.length === 0;

    const updatedColumnCards = isColumnEmpty
      ? [{ ...moveableCard, sort_order: 1 }]
      : targetColumn.cards.map(card => {
        const updated = arg.cards.find(c => c.card_id === card.id);
        return updated ? { ...card, sort_order: updated.sort_order } : card;
      }).sort((a, b) => a.sort_order - b.sort_order);

    const finalColumns = newColumns.map(col => col.id === columnId ? { ...col, cards: updatedColumnCards } : col);

    // 6. Set final state
    setColumns(finalColumns);
  } finally {
    // Reset form and submitting state
    resetForm();
    setSubmitting(false);
  }
};

export const moveCardWithinColumn = async (
  dispatch,
  setColumns,
  moveableCard,
  currentColumn,
  values,
  resetForm,
  setSubmitting,
  urlBoardId,
  columns
) => {
  const targetPosition = parseInt(values?.move_task.position);

  // Remove moved card and insert at new index
  let otherCards = currentColumn.cards.filter(card => card.id !== moveableCard.id);
  otherCards.splice(targetPosition - 1, 0, moveableCard);

  // Reassign sort_order to each card
  const cards = otherCards.map((card, index) => ({ card_id: card.id, sort_order: index + 1 }));

  // Dispatch sort order update to backend, update state on success
  dispatch(sortCardOrder({ column_id: parseInt(currentColumn.id), cards, board_id: parseInt(urlBoardId) })).then(({ meta: { arg } }) => {
    const newColumn = columns.find(column => column.id === parseInt(arg.column_id));
    const newCard = newColumn.cards.map(card => {
      const matchedCard = arg.cards.find(cardArg => cardArg.card_id === card.id);
      return card.id === matchedCard.card_id ? { ...card, sort_order: matchedCard.sort_order } : card;
    });
    const sortedCards = newCard.sort((a, b) => a.sort_order - b.sort_order);
    const newColumns = columns.map(column =>
      column.id === parseInt(arg.column_id)
        ? { ...column, cards: sortedCards }
        : column
    );
    setColumns(newColumns);
  }).finally(() => {
    resetForm();
    setSubmitting(false);
  });
}

export const handleUpdateTaskPriority = async (dispatch, values, resetForm, setSubmitting) => {
  const priorityData = {
    task_id: values.task_id,
    priority: values.priority,
    board_id: values.board_id,
    column_id: values.column_id,
    sprint_id: values?.sprint_id
  };
  dispatch(setTaskPriority(priorityData)).finally(() => {
    resetForm();
    setSubmitting(false);
  });
}

export const updateTaskCard = (dispatch, values, setSubmitting) => {
  let taskFromValues;
  // Find the task to update by ID
  for (const column of values.columns) {
    const foundCard = column.cards.find(card => card.task_id === values.task_id);
    if (foundCard) {
      taskFromValues = foundCard;
      break;
    }
  }

  // Build update payload
  const updatedTask = {
    card_data: {
      board_id: taskFromValues.board_id,
      column_id: taskFromValues.column_id,
      due_date: taskFromValues?.due_date ? taskFromValues?.due_date : "",
      sort_order: taskFromValues?.sort_order ?? 0,
      sprint_id: taskFromValues?.sprint_id ?? 0,
      archived: taskFromValues?.archived ?? false,
    },
    id: taskFromValues.task_id,
    title: taskFromValues.title,
    content: taskFromValues.description,
    excerpt: "",
  }

  // Update card via backend
  dispatch(updateCard({ ...updatedTask, id: values.task_id })).finally(() => {
    setSubmitting(false);
  })
}

export const handleCreateCard = (dispatch, values, setSubmitting, columns) => {
  // Find the column to add card to (for sort order)
  const currentColumn = columns.find((column) => column.id === values.column_id);
  const lastSortOrder = currentColumn?.cards?.length + 1 ?? 1;

  // Build new card object w/ temp ID
  const cardData = {
    column_id: values.column_id,
    board_id: values.board_id,
    title: values.card_title,
    slug: values.card_slug,
    id: `temp-${Date.now()}`, // Temporary local ID before backend assigns one
    // TODO: Update sprint_id and due_date handling for future improvements
    sprint_id: 1,
    sort_order: lastSortOrder,
    due_date: ''
  }
  // Create card via backend
  dispatch(createCard(cardData)).finally(() => setSubmitting(false))
}

export const handleUpdateColumn = (dispatch, values, setSubmitting, resetForm) => {
  const updatedColumnData = {
    id: values.column_id,
    board_id: values.board_id,
    column_title: values.column_title,
    column_slug: values.column_slug,
    sort_order: values.sort_order,
  }
  // Update column via backend
  dispatch(updateColumn(updatedColumnData)).finally(() => {
    setSubmitting(false);
    resetForm();
  })
}

export const handleCreateColumn = (dispatch, setOpenColumnInput, setColumns, columns, values, setSubmitting, resetForm) => {
  const newColumnData = {
    id: `temp-${Date.now()}`, // Temporary ID for frontend rendering
    board_id: values.board_id,
    column_title: values.column_title,
    column_slug: values.column_slug,
    column_color: values.column_color,
    sort_order: columns.length + 1
  }
  // Create the new column in backend, append to UI on success
  dispatch(createColumn(newColumnData)).then(({ payload }) => {
    setColumns([...columns, { ...payload.res, cards: [] }]);
  }).finally(() => {
    setOpenColumnInput(false);
    setSubmitting(false);
    resetForm();
  });
}

export const handleDragEnd = (
  event,
  setActiveCard,
  columns,
  dispatch,
  setColumns,
  urlBoardId,
  isBacklog = false,
  backlogCards = [],
) => {
  const { active, over } = event;
  setActiveCard(null);

  if (!over) return;

  const activeType = active?.data?.current?.type;
  const overType = over?.data?.current?.type;

  // Ignore invalid collisions
  if (activeType === "column" && overType === "card") return;
  if (!activeType || !overType) return;

  // ========== COLUMN SORTING ==========
  if (activeType === "column" && overType === "column") {
    const activeColumnId = active.id.replace("column-", "");
    const overColumnId = over.id.replace("column-", "");

    const oldIndex = columns.findIndex((c) => `${c.id}` === activeColumnId);
    const newIndex = columns.findIndex((c) => `${c.id}` === overColumnId);

    if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) return;

    const newColumns = arrayMove(columns, oldIndex, newIndex);
    setColumns(newColumns);

    // Update backend order only if changed
    const updated = newColumns.map((col, idx) => ({
      ...col,
      sort_order: idx + 1,
    }));

    updated.forEach((col, idx) => {
      const prevOrder = columns.find((c) => c.id === col.id)?.sort_order;
      if (prevOrder !== col.sort_order) {
        dispatch(
          sortColumn({
            sort_order: idx + 1,
            board_id: parseInt(urlBoardId, 10),
            column_id: col.id
          })
        );
      }
    });

    return;
  }

  // ========== BACKLOG CARD SORTING / MOVING ==========
  if (activeType === "card" && isBacklog) {
    if (active.id !== over?.id) {
      const oldIndex = backlogCards.findIndex(card => `card-${card.id}` === active.id);
      const newIndex = backlogCards.findIndex(card => `card-${card.id}` === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        let newCardOrder = arrayMove(backlogCards, oldIndex, newIndex);
        newCardOrder = newCardOrder.map((card, index) => ({ ...card, sort_order: index + 1 }));
        dispatch(sortCardOrder({ board_id: urlBoardId, cards: newCardOrder }));
      }
    }
  };

  // ========== CARD SORTING / MOVING ==========
  if (activeType === "card") {
    const activeCardId = active.id.replace("card-", "");

    // Determine source and destination columns
    const activeContainerId = active?.data?.current?.sortable?.containerId;
    const overContainerId = over?.data?.current?.sortable?.containerId;

    const sourceColumnId = activeContainerId
      ? activeContainerId.replace("Sortable-", "")
      : null;

    let destinationColumnId = overContainerId
      ? overContainerId.replace("Sortable-", "")
      : null;

    // Case 1: Dropped on column header or background
    if (!destinationColumnId && overType === "column") {
      destinationColumnId = over.data.current.columnId;
    }

    // Case 2: Dropped on explicit empty dropzone
    if (!destinationColumnId && String(over.id).startsWith("dropzone-")) {
      destinationColumnId = String(over.id).replace("dropzone-", "");
    }


    if (!sourceColumnId || !destinationColumnId) return;

    // detect the real destination column
    let actualDestinationColumnId = destinationColumnId;


    // if over a column (empty or not), trust columnId
    if (overType === "column" && over?.data?.current?.columnId) {
      actualDestinationColumnId = String(over.data.current.columnId);
    }

    // if dropped on explicit dropzone
    if (String(over.id).startsWith("dropzone-")) {
      actualDestinationColumnId = String(over.id).replace("dropzone-", "");
    }

    const sameColumn =
      String(sourceColumnId) === String(actualDestinationColumnId);

    // Deep copy columns
    const newColumns = columns.map((col) => ({
      ...col,
      cards: Array.isArray(col.cards) ? [...col.cards] : [],
    }));

    const sourceIndex = newColumns.findIndex(
      (c) => Number(c.id) === Number(sourceColumnId)
    );
    const destIndex = newColumns.findIndex(
      (c) => Number(c.id) === Number(actualDestinationColumnId)
    );
    if (sourceIndex === -1 || destIndex === -1) return;

    const sourceCards = newColumns[sourceIndex].cards;
    const destCards = newColumns[destIndex].cards;

    const cardToMove = sourceCards.find((c) => `${c.id}` === activeCardId);
    if (!cardToMove) return;

    // Remove from source
    const updatedSource = sourceCards.filter((c) => `${c.id}` !== activeCardId);

    // 🧠 Determine where to insert in destination
    let overIndex = destCards.length;

    if (overType === "card") {
      const overCardId = over.id.replace("card-", "");
      const foundIndex = destCards.findIndex((c) => `${c.id}` === overCardId);
      overIndex = foundIndex >= 0 ? foundIndex : destCards.length;
    }

    // 🟢 Handle dropping into an empty column
    if (overType === "column" && destCards.length === 0) {
      overIndex = 0;
    }

    // Insert the card
    let updatedDestination;
    if (sameColumn) {
      updatedDestination = arrayMove(
        destCards,
        active.data.current.sortable.index,
        overIndex
      );
      newColumns[sourceIndex].cards = updatedDestination;
    } else {
      updatedDestination = [...destCards];
      updatedDestination.splice(overIndex, 0, {
        ...cardToMove,
        column_id: parseInt(destinationColumnId, 10),
      });
      newColumns[sourceIndex].cards = updatedSource;
      newColumns[destIndex].cards = updatedDestination;
    }

    // Update UI
    setColumns(newColumns);

    // Dispatch backend updates
    const updatableCardData = updatedDestination.map((card, idx) => ({
      card_id: card.id,
      sort_order: idx + 1,
    }));

    if (sameColumn) {
      dispatch(
        sortCardOrder({
          column_id: parseInt(destinationColumnId, 10),
          cards: updatableCardData,
          board_id: parseInt(urlBoardId, 10),
          ...(cardToMove?.sprint_id ? { sprint_id: cardToMove.sprint_id } : {}),
        })
      );
    } else {
      dispatch(
        moveCard({
          card_id: cardToMove.id,
          column_id: parseInt(actualDestinationColumnId),
          board_id: parseInt(urlBoardId, 10),
          ...(cardToMove?.sprint_id ? { sprint_id: cardToMove.sprint_id } : {}),
        })
      );
      dispatch(
        sortCardOrder({
          column_id: parseInt(actualDestinationColumnId),
          cards: updatableCardData,
          board_id: parseInt(urlBoardId, 10),
          ...(cardToMove?.sprint_id ? { sprint_id: cardToMove.sprint_id } : {}),
        })
      );
    }
  }

};

export const generatePastelColor = (seed) => {
  let hash = 0;
  const str = String(seed);

  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }

  hash = Math.abs(hash);

  const goldenRatio = 0.618033988749;
  const hue = ((hash * goldenRatio) % 1) * 360;

  const saturation = 65 + ((hash * 0.1) % 20);
  const lightness = 80 + ((hash * 0.2) % 15);

  return `hsl(${Math.floor(hue)}, ${Math.floor(saturation)}%, ${Math.floor(lightness)}%)`;
};

export const adjustColor = (hslColor, diff = -12) => {
  return hslColor.replace(/(\d+)%\)/, (match, p1) => {
    let newLightness = Math.min(95, Math.max(0, parseInt(p1) + diff));
    return `${newLightness}%)`;
  });
};

export const adjustOpacity = (color, opacity) => {
  if (color?.startsWith('#')) {
    const hex = color.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }

  if (color?.startsWith('rgb')) {
    const values = color.match(/\d+\.?\d*/g);
    if (values) {
      return `rgba(${values[0]}, ${values[1]}, ${values[2]}, ${opacity})`;
    }
  }

  return color;
};