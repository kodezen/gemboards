import { createCard, moveCard, sortCardOrder, updateCard } from "@ZBRedux/slices/BoardSlice/cards/cards";
import { createColumn, sortColumn, updateColumn } from "@ZBRedux/slices/BoardSlice/columns/columns";
import { addTaskComment } from "@ZBRedux/slices/BoardSlice/comments/comments";
import { setTaskPriority } from "@ZBRedux/slices/BoardSlice/TaskDetailsActions/TaskDetailsActions";
import { current_user_id } from "@ZBUtils/helper";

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
        return { ...column, cards: column.cards.filter(card => card.id !== moveableCard.id ), };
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

    const finalColumns = newColumns.map(col => col.id === columnId ? { ...col, cards: updatedColumnCards } : col );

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
    column_id: values.column_id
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
    sort_order: values.sort_order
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
    column_icon: values.column_icon,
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

// export const handleDragEnd = (
//   event,
//   setActiveCard,
//   columns,
//   dispatch,
//   setColumns,
//   urlBoardId
// ) => {
//   console.log({event,
//   setActiveCard,
//   columns,
//   dispatch,
//   setColumns,
//   urlBoardId})
//   const { active, over } = event;
//   setActiveCard(null);

//   if (!over || active.id === over.id) return;

//   const isActiveColumn = active.id.startsWith("column-");
//   const isOverColumn = over.id.startsWith("column-");

//   // COLUMN SORTING
//   if (isActiveColumn && isOverColumn) {
//     console.log('called 1')
//     const activeColumnId = active.id.replace("column-", "");
//     const overColumnId = over.id.replace("column-", "");

//     const oldIndex = columns.findIndex((c) => `${c.id}` === activeColumnId);
//     const newIndex = columns.findIndex((c) => `${c.id}` === overColumnId);

//     const newColumns = [...columns];
//     const [movedColumn] = newColumns.splice(oldIndex, 1);
//     newColumns.splice(newIndex, 0, movedColumn);

//     const sortedColumns = newColumns.map((col, index) => ({
//       ...col,
//       sort_order: index + 1,
//     }));

//     // Dispatch updates only if sort order changed
//     sortedColumns.forEach((col) => {
//       const prevOrder = columns.find((c) => c.id === col.id)?.sort_order;
//       if (prevOrder !== col.sort_order) {

//     console.log('called 2')
//         dispatch(
//           sortColumn({
//             column_id: col.id,
//             sort_order: col.sort_order,
//             board_id: parseInt(urlBoardId),
//           })
//         );
//       }
//     });

//     return;
//   }

//   // CARD SORTING / MOVING
//   if (active.id.startsWith("card-") && over.id) {
//     const activeCardId = active.id.replace("card-", "");

//     // container IDs tell us which column the card came from and went to
//     const activeContainerId =
//       active.data.current?.sortable?.containerId || null;
//     const overContainerId = over.data.current?.sortable?.containerId || null;

//     // Extract the numeric column IDs
//     const sourceColumnId = activeContainerId
//       ? activeContainerId.replace("Sortable-", "")
//       : null;
//     const destinationColumnId = overContainerId
//       ? overContainerId.replace("Sortable-", "")
//       : null;

//     if (!sourceColumnId || !destinationColumnId) return;

//     const sameColumn = sourceColumnId === destinationColumnId;

//     // Deep clone columns
//     const newColumns = columns.map((col) => ({
//       ...col,
//       cards: [...col.cards],
//     }));

//     const sourceColumnIndex = newColumns.findIndex(
//       (c) => Number(c.id) === Number(sourceColumnId)
//     );
//     const destinationColumnIndex = newColumns.findIndex(
//       (c) => Number(c.id) === Number(destinationColumnId)
//     );

//     const sourceCards = newColumns[sourceColumnIndex]?.cards;
//     const destinationCards = newColumns[destinationColumnIndex]?.cards;

//     // find dragged card
//     const cardToMove = sourceCards?.find(
//       (card) => `${card.id}` === activeCardId
//     );
//     if (!cardToMove) return;

//     // Remove from source
//     const updatedSourceCards = sourceCards.filter(
//       (c) => `${c.id}` !== activeCardId
//     );

//     // Determine drop position
//     let destinationCardIndex = 0;
//     if (over.id.startsWith("card-")) {
//       const overCardId = over.id.replace("card-", "");
//       destinationCardIndex = destinationCards.findIndex(
//         (c) => `${c.id}` === overCardId
//       );
//       if (destinationCardIndex === -1)
//         destinationCardIndex = destinationCards.length;
//     } else {
//       destinationCardIndex = destinationCards.length;
//     }

//     // Insert into destination
//     const updatedDestinationCards = [...destinationCards];
//     updatedDestinationCards.splice(destinationCardIndex, 0, cardToMove);

//     // If same column → only sort order update
//     if (sameColumn) {
//       const updatableCardData = updatedDestinationCards.map((card, index) => ({
//         card_id: card.id,
//         sort_order: index + 1,
//       }));

//       dispatch(
//         sortCardOrder({
//           column_id: parseInt(destinationColumnId),
//           cards: updatableCardData,
//           board_id: parseInt(urlBoardId),
//         })
//       );
//     } else {
//       // If moved to another column → moveCard then sortCardOrder
//       dispatch(
//         moveCard({
//           card_id: cardToMove.id,
//           column_id: parseInt(destinationColumnId),
//           board_id: parseInt(urlBoardId),
//         })
//       );

//       const updatableCardData = updatedDestinationCards.map((card, index) => ({
//         card_id: card.id,
//         sort_order: index + 1,
//       }));

//       dispatch(
//         sortCardOrder({
//           column_id: parseInt(destinationColumnId),
//           cards: updatableCardData,
//           board_id: parseInt(urlBoardId),
//         })
//       );
//     }
//   }
// };

export const handleDragEnd = (
  event,
  setActiveCard,
  columns,
  dispatch,
  setColumns,
  urlBoardId
) => {
  const { active, over } = event;
  setActiveCard(null);

  if (!over || active.id === over.id) return;

  const isActiveColumn = String(active.id).startsWith("column-");
  const isOverColumn = String(over.id).startsWith("column-");

  // ---------- COLUMN SORTING (robust to hovering over cards) ----------
  if (isActiveColumn) {
    // determine the target column id whether `over` is a column or a card inside a column
    let activeColumnId = String(active.id).replace("column-", "");
    let overColumnId = null;

    if (isOverColumn) {
      overColumnId = String(over.id).replace("column-", "");
    } else {
      // if over is a card (or something inside a column), try to read containerId set by useSortable data
      const overContainerId = over?.data?.current?.sortable?.containerId || null;
      if (overContainerId && String(overContainerId).startsWith("Sortable-")) {
        overColumnId = String(overContainerId).replace("Sortable-", "");
      }
    }

    // If we couldn't determine target column, bail out
    if (!overColumnId) {
      return;
    }

    const oldIndex = columns.findIndex((c) => `${c.id}` === `${activeColumnId}`);
    const newIndex = columns.findIndex((c) => `${c.id}` === `${overColumnId}`);

    // If indices invalid or same, nothing to do
    if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) {
      return;
    }

    // Reorder locally (immediate UI feedback)
    const newColumns = [...columns];
    const [movedColumn] = newColumns.splice(oldIndex, 1);
    newColumns.splice(newIndex, 0, movedColumn);

    // Update local state so the UI reflects the new order immediately
    if (typeof setColumns === "function") {
      setColumns(newColumns);
    }

    // new sort_order payload and dispatch backend updates only if changed
    const sortedColumns = newColumns.map((col, idx) => ({ ...col, sort_order: idx + 1 }));

    sortedColumns.forEach((col) => {
      const prevOrder = columns.find((c) => c.id === col.id)?.sort_order;
      if (prevOrder !== col.sort_order) {
        dispatch(
          sortColumn({
            column_id: col.id,
            sort_order: col.sort_order,
            board_id: parseInt(urlBoardId, 10),
          })
        );
      }
    });

    return;
  }

  // ---------- CARD SORTING / MOVING ----------
  if (String(active.id).startsWith("card-") && over.id) {
    const activeCardId = String(active.id).replace("card-", "");

    // container IDs tell us which column the card came from and went to
    const activeContainerId =
      active?.data?.current?.sortable?.containerId || null;
    const overContainerId = over?.data?.current?.sortable?.containerId || null;

    const sourceColumnId = activeContainerId
      ? String(activeContainerId).replace("Sortable-", "")
      : null;
    const destinationColumnId = overContainerId
      ? String(overContainerId).replace("Sortable-", "")
      : null;

    if (!sourceColumnId || !destinationColumnId) return;

    const sameColumn = sourceColumnId === destinationColumnId;

    // Deep clone columns
    const newColumns = columns.map((col) => ({
      ...col,
      cards: Array.isArray(col.cards) ? [...col.cards] : [],
    }));

    const sourceColumnIndex = newColumns.findIndex(
      (c) => Number(c.id) === Number(sourceColumnId)
    );
    const destinationColumnIndex = newColumns.findIndex(
      (c) => Number(c.id) === Number(destinationColumnId)
    );

    const sourceCards = newColumns[sourceColumnIndex]?.cards || [];
    const destinationCards = newColumns[destinationColumnIndex]?.cards || [];

    // find dragged card
    const cardToMove = sourceCards.find((card) => `${card.id}` === activeCardId);
    if (!cardToMove) return;

    // Remove from source
    const updatedSourceCards = sourceCards.filter(
      (c) => `${c.id}` !== activeCardId
    );
    newColumns[sourceColumnIndex] = {
      ...newColumns[sourceColumnIndex],
      cards: updatedSourceCards,
    };

    // Determine drop position
    let destinationCardIndex = 0;
    if (String(over.id).startsWith("card-")) {
      const overCardId = String(over.id).replace("card-", "");
      destinationCardIndex = destinationCards.findIndex((c) => `${c.id}` === overCardId);
      if (destinationCardIndex === -1) destinationCardIndex = destinationCards.length;
    } else {
      destinationCardIndex = destinationCards.length;
    }

    // Insert into destination
    const updatedDestinationCards = [...destinationCards];
    const insertIndex = Math.min(Math.max(0, destinationCardIndex), updatedDestinationCards.length);
    updatedDestinationCards.splice(insertIndex, 0, cardToMove);

    newColumns[destinationColumnIndex] = {
      ...newColumns[destinationColumnIndex],
      cards: updatedDestinationCards,
    };

    // Update UI immediately
    if (typeof setColumns === "function") {
      setColumns(newColumns);
    }

    // If same column → only sort order update
    if (sameColumn) {
      const updatableCardData = updatedDestinationCards.map((card, index) => ({
        card_id: card.id,
        sort_order: index + 1,
      }));

      dispatch(
        sortCardOrder({
          column_id: parseInt(destinationColumnId, 10),
          cards: updatableCardData,
          board_id: parseInt(urlBoardId, 10),
        })
      );
    } else {
      // If moved to another column → moveCard then sortCardOrder
      dispatch(
        moveCard({
          card_id: cardToMove.id,
          column_id: parseInt(destinationColumnId, 10),
          board_id: parseInt(urlBoardId, 10),
        })
      );

      const updatableCardData = updatedDestinationCards.map((card, index) => ({
        card_id: card.id,
        sort_order: index + 1,
      }));

      dispatch(
        sortCardOrder({
          column_id: parseInt(destinationColumnId, 10),
          cards: updatableCardData,
          board_id: parseInt(urlBoardId, 10),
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