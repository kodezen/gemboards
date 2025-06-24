import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, makeRequest, namespace, rest_url } from "@ZUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@ZRedux/slices/notificationSlice/notificationSlice";
import axios from "axios";

export const createCard = createAsyncThunk( 'contentManager/createCard', async (cardData, thunkAPI) => {
    try {
      const res = await makeRequest('create_card', cardData);

      thunkAPI.dispatch(
        showNotification({
          message: __('Card created successfully', 'zenboards'),
          isShow: true,
          type: 'success',
        })
      );

      return {
        res,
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
  }
);

export const updateCard = createAsyncThunk( 'contentManager/updateCard', async (cardData, thunkAPI) => {
    try {
      // const res = axios.post(`${rest_url}wp/v2/zenboards_task/${cardData.task_id}`, cardData);
      const res = API.post(`${namespace}zenboards_task/${parseInt(cardData.task_id)}`, cardData);
      // const res = API.get(`wp/v2/zenboards_task/${cardData.task_id}`);

      thunkAPI.dispatch(
        showNotification({
          message: __('Card updated successfully', 'zenboards'),
          isShow: true,
          type: 'success',
        })
      );

      return {
        data: res.data,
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


export const deleteCard = createAsyncThunk('contentManager/deleteCard', ({columnId, cardId, boardId}, thunkAPI) => {
    try {
        return makeRequest('delete_card', {card_id: cardId})
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Card deleted successfully', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return {res, cardId,  columnId,  boardId};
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

export const archiveCard = createAsyncThunk('contentManager/archiveCard', ({columnId, cardId, boardId}, thunkAPI) => {
    try {
        return makeRequest('archive_card', {card_id: cardId})
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Card archived successfully', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return {res, cardId,  columnId,  boardId};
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
