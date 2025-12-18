import { createAsyncThunk } from "@reduxjs/toolkit";
import { API, makeRequest, namespace} from "@ZBUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@ZBRedux/slices/notificationSlice/notificationSlice";

export const createCard = createAsyncThunk('zenBoards/createCard', async (cardData, thunkAPI) => {
  // const { id, ...restCardData } = cardData;
  try {
    if (cardData?.labels && cardData?.labels.length > 0) cardData.labels = cardData?.labels?.map(item => item.slug);
    const res = await makeRequest('create_card', { ...cardData });
    thunkAPI.dispatch(
      showNotification({
        message: __('Card created successfully', 'zenboards'),
        isShow: true,
        type: 'success',
      })
    );

    return {
      res: { ...cardData, ...res },
      columnId: cardData.column_id,
      boardId: cardData.board_id,
      cardData,
    };
  } catch (error) {
    thunkAPI.dispatch(
      showNotification({
        message: error?.message || 'Failed to create card',
        isShow: true,
        type: 'error',
      })
    );

    return thunkAPI.rejectWithValue({
      error: error.message,
      columnId: cardData.column_id,
      boardId: cardData.board_id,
      cardData,
    });
  }
});
export const fetchCard = createAsyncThunk('zenBoards/fetchCard', async (id, thunkAPI) => {
  try {
    const res = await API.get(namespace + 'cards/' + id );
    thunkAPI.dispatch(
      showNotification({
        message: __('Card created successfully', 'zenboards'),
        isShow: true,
        type: 'success',
      })
    );

    return {
      res: res.data,
      columnId: res.data.column_id,
      boardId: res.data.board_id,
    };
  } catch (error) {
    thunkAPI.dispatch(
      showNotification({
        message: error?.message || 'Failed to create card',
        isShow: true,
        type: 'error',
      })
    );

    return thunkAPI.rejectWithValue({
      error: error.message,
      columnId: cardData.column_id,
      boardId: cardData.board_id,
      cardData,
    });
  }
});

export const updateCard = createAsyncThunk('zenBoards/updateCard', async (cardData, thunkAPI) => {
  try {
    if (cardData?.labels && cardData?.labels.length > 0) cardData.labels = cardData?.labels?.map(item => item.slug);
    const res = await makeRequest('create_card', { ...cardData });

    // thunkAPI.dispatch(
    //   showNotification({
    //     message: __('Card updated successfully', 'zenboards'),
    //     isShow: true,
    //     type: 'success',
    //   })
    // );

    return {
      data: res,
      cardData,
    };
  } catch (error) {
    thunkAPI.dispatch(
      showNotification({
        message: error?.message || 'Failed to create card',
        isShow: true,
        type: 'error',
      })
    );

    return thunkAPI.rejectWithValue({
      error: error.message,
      columnId: cardData.column_id,
      boardId: cardData.board_id,
      cardData,
    });
  }
}
);

export const deleteCard = createAsyncThunk('zenBoards/deleteCard', ({ columnId, cardId, boardId, sprintId }, thunkAPI) => {
  try {
    return makeRequest('delete_card', { card_id: cardId })
      .then((res) => {
        thunkAPI.dispatch(
          showNotification({
            message: __('Card deleted successfully', 'zenboards'),
            isShow: true,
            type: 'success',
          })
        );
        return { res, cardId, columnId, boardId, sprintId };
      })
  } catch (error) {
    thunkAPI.dispatch(
      showNotification({
        message: error,
        isShow: true,
        type: 'error',
      })
    );
    return thunkAPI.rejectWithValue(error.message);
  }
})

export const archiveCard = createAsyncThunk('zenBoards/archiveCard', ({ columnId, cardId, boardId, sprintId }, thunkAPI) => {
  try {
    return makeRequest('archive_card', { card_id: cardId })
      .then((res) => {
        thunkAPI.dispatch(
          showNotification({
            message: __('Card archived successfully', 'zenboards'),
            isShow: true,
            type: 'success',
          })
        );
        return { res, cardId, columnId, boardId, sprintId };
      })
  } catch (error) {
    thunkAPI.dispatch(
      showNotification({
        message: error,
        isShow: true,
        type: 'error',
      })
    );
    return thunkAPI.rejectWithValue(error.message);
  }
})

export const moveCard = createAsyncThunk('zenBoards/moveCard', ({ column_id = 0, card_id, board_id, sprint_id = 0 }, thunkAPI) => {
  try {
    let params = {
      card_id,
    }

    if (sprint_id && column_id) params.column_id = column_id;
    else if (column_id) params.column_id = column_id;
    if (sprint_id) params.sprint_id = !isNaN(sprint_id) ? sprint_id : 0;

    return makeRequest('move_card', params)
      .then((res) => {
        thunkAPI.dispatch(
          showNotification({
            message: __('Card moved successfully', 'zenboards'),
            isShow: true,
            type: 'success',
          })
        );
        return { res, card_id, column_id, board_id, sprint_id: !isNaN(sprint_id) ? sprint_id : 0 };
      })
  } catch (error) {
    thunkAPI.dispatch(
      showNotification({
        message: error,
        isShow: true,
        type: 'error',
      })
    );
    return thunkAPI.rejectWithValue(error.message);
  }
})

export const sortCardOrder = createAsyncThunk('zenBoards/sortCardOrder', ({ column_id = 0, cards, board_id }, thunkAPI) => {
  try {
    return makeRequest('sort_cards', { cards })
      .then((res) => {
        return { res, cards, column_id, board_id };
      })
  } catch (error) {
    thunkAPI.dispatch(
      showNotification({
        message: error,
        isShow: true,
        type: 'error',
      })
    );
    return thunkAPI.rejectWithValue(error.message);
  }
})
