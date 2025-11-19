import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { makeRequest } from "@ZBUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@ZBRedux/slices/notificationSlice/notificationSlice";

export const createColumn = createAsyncThunk('zenBoards/createColumn', (columnData, thunkAPI) => {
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
                return {res, tempId: columnData.id};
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

export const updateColumn = createAsyncThunk('zenBoards/updateColumn', (columnData, thunkAPI) => {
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
                return {res, board_id: columnData.board_id};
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

export const deleteColumn = createAsyncThunk('zenBoards/deleteColumn', ({column_id, board_id}, thunkAPI) => {
    try {
        return makeRequest('delete_column', {column_id})
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Column deleted successfully', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return {column_id, board_id};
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

export const sortColumn = createAsyncThunk(
    'zenBoards/sortColumn',
    async ({ column_id = 0, sort_order, board_id, sprint_id = 0 }, thunkAPI) => {

        let params = {
            sort_order,
            board_id,
        };

        if(column_id) params.column_id = column_id;
        if(sprint_id) params.sprint_id = sprint_id;

        try {
            const res = await makeRequest('sort_column_order', params);
            thunkAPI.dispatch(
                showNotification({
                    message: __('Column sorted successfully', 'zenboards'),
                    isShow: true,
                    type: 'success',
                })
            );
            return { column_id, board_id, sort_order };
        } catch (error) {
            thunkAPI.dispatch(
                showNotification({
                    message: error?.message || 'Something went wrong',
                    isShow: true,
                    type: 'error',
                })
            );
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

