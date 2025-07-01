import { current_user_id } from "@ZUtils/helper";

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