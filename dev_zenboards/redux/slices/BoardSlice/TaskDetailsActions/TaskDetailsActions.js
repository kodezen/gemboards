import { __ } from "@wordpress/i18n";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { makeRequest } from "@ZUtils/helper";
import { showNotification } from "@ZRedux/slices/notificationSlice/notificationSlice";

export const setTaskPriority = createAsyncThunk('zenBoards/setTaskPriority', (priorityData, thunkAPI) => {
    try {
        return makeRequest('set_task_priority', {task_id: priorityData.task_id, priority: priorityData.priority})
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Priority updated successfully', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                console.log({res});
                return {res, board_id: priorityData.board_id, column_id: priorityData.column_id, task_id: priorityData.task_id};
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

export const setLabels = createAsyncThunk('zenBoards/setLabels', (labelsData, thunkAPI) => {
    try {
        return makeRequest('set_task_labels', {task_id: labelsData.task_id, labels: labelsData.labels, board_id: labelsData.board_id})
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Labels updated successfully', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                console.log({res});
                return {res, board_id: labelsData.board_id, column_id: labelsData.column_id, task_id: labelsData.task_id};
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