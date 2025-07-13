import { __ } from "@wordpress/i18n";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { makeRequest } from "@ZUtils/helper";
import { showNotification } from "@ZRedux/slices/notificationSlice/notificationSlice";

export const addTaskComment = createAsyncThunk('zenBoards/addTaskComment', (commentData, thunkAPI) => {
    try {
        return makeRequest('add_task_comment', {task_id: commentData.task_id, comment: commentData.comment})
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Comment added successfully', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                console.log({res});
                return {res, board_id: commentData.board_id, column_id: commentData.column_id, task_id: commentData.task_id};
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