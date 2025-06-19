import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { makeRequest } from "@ZUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@ZRedux/slices/notificationSlice/notificationSlice";

export const getAllColumns = createAsyncThunk('contentManager/getAllColumns', (boardId, thunkAPI) => {
    try {
        const params = boardId ? { board_id: boardId } : {};
        return makeRequest('get_columns', params)
            .then((res) => {
                return res;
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

export const createColumn = createAsyncThunk('contentManager/createColumn', (columnData, thunkAPI) => {
    try {
        return makeRequest('create_column', columnData)
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Column created successfully', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return res;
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

export const updateColumn = createAsyncThunk('contentManager/updateColumn', (columnData, thunkAPI) => {
    try {
        return makeRequest('create_column', columnData)
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Column updated successfully', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return res;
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

export const deleteColumn = createAsyncThunk('contentManager/deleteColumn', (id, thunkAPI) => {
    try {
        return makeRequest('delete_column', {column_id: id})
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Column deleted successfully', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return id;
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
