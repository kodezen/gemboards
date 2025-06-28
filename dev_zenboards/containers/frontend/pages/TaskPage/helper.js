import { current_user_id } from "@ZUtils/helper";

export const getBoardInitialValue = (boardId = null, data = null) => {
    if (boardId && data) {
        data = data.find((item) => parseInt(item?.board_id) === parseInt(boardId));
        return data; //todo: Fix the sort order later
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