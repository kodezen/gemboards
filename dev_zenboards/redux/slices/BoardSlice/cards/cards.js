import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, makeRequest, namespace, rest_url } from "@ZBUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@ZBRedux/slices/notificationSlice/notificationSlice";

export const createCard = createAsyncThunk('zenBoards/createCard', async (cardData, thunkAPI) => {
  const { id, ...restCardData } = cardData;
  console.log({cardData})
  try {
    const res = await API.post(`${namespace}zenboards_task`, { card_data: { ...restCardData }, title: restCardData?.card_title, slug: restCardData?.card_slug, content: '', excerpt: '' });

    thunkAPI.dispatch(
      showNotification({
        message: __('Card created successfully', 'zenboards'),
        isShow: true,
        type: 'success',
      })
    );

    return {
      res: {...res.data.card_data, title: res.data.title.raw, slug: res.data.slug, description: res.data.content.raw},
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

export const updateCard = createAsyncThunk('zenBoards/updateCard', async (cardData, thunkAPI) => {
  try {
    const res = await API.put(`${namespace}zenboards_task/${parseInt(cardData.id)}`, cardData);

    thunkAPI.dispatch(
      showNotification({
        message: __('Card updated successfully', 'zenboards'),
        isShow: true,
        type: 'success',
      })
    );

    return {
      data: {...res.data.card_data, title: res.data.title.raw, slug: res.data.slug, description: res.data.content.raw},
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


export const deleteCard = createAsyncThunk('zenBoards/deleteCard', ({ columnId, cardId, boardId }, thunkAPI) => {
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
        return { res, cardId, columnId, boardId };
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

export const archiveCard = createAsyncThunk('zenBoards/archiveCard', ({ columnId, cardId, boardId }, thunkAPI) => {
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
        return { res, cardId, columnId, boardId };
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

export const moveCard = createAsyncThunk('zenBoards/moveCard', ({ column_id, card_id, board_id }, thunkAPI) => {
  try {
    return makeRequest('move_card', { card_id, column_id })
      .then((res) => {
        thunkAPI.dispatch(
          showNotification({
            message: __('Card moved successfully', 'zenboards'),
            isShow: true,
            type: 'success',
          })
        );
        return { res, card_id, column_id, board_id};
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

export const sortCardOrder = createAsyncThunk('zenBoards/sortCardOrder', ({ column_id, cards, board_id }, thunkAPI) => {
  try {
    return makeRequest('sort_cards', {cards})
      .then((res) => {
        return { res, cards, column_id, board_id};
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
