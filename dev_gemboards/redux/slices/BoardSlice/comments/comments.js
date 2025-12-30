import { __ } from "@wordpress/i18n";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { makeRequest } from "@GemBoardsUtils/helper";
import { showNotification } from "@GemBoardsRedux/slices/notificationSlice/notificationSlice";

export const addTaskComment = createAsyncThunk('zenBoards/addTaskComment', (commentData, thunkAPI) => {
    const { task_id, comment, column_id, board_id } = commentData;
    try {
        return makeRequest('add_task_comment', { task_id, comment })
            .then((res) => {
                // thunkAPI.dispatch(
                //     showNotification({
                //         message: __('Comment added successfully', 'gemboards'),
                //         isShow: true,
                //         type: 'success',
                //     })
                // );
                return { res, column_id, board_id };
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

export const updateTaskComment = createAsyncThunk('zenBoards/updateTaskComment', (commentData, thunkAPI) => {
    const { comment_id, comment, task_id, column_id, board_id, sprint_id } = commentData;
    try {
        return makeRequest('edit_task_comment', { comment_id, comment })
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Comment updated successfully', 'gemboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return { comment_id, comment, task_id, column_id, board_id, sprint_id };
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

export const deleteTaskComment = createAsyncThunk('zenBoards/deleteTaskComment', (commentData, thunkAPI) => {
    const { comment_id, task_id, column_id, board_id, sprint_id } = commentData;
    try {
        return makeRequest('delete_task_comment', { comment_id })
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Comment deleted successfully', 'gemboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return { comment_id, task_id, column_id, board_id, sprint_id };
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