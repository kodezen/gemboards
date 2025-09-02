import { __ } from "@wordpress/i18n";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { API, makeRequest, namespace } from "@ZUtils/helper";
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
    const {name, meta} = labelsData;
    try {
        return API.post(namespace + 'zenboards_label', {name, meta})
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Labels updated successfully', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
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
});

export const deleteLabels = createAsyncThunk('zenBoards/deleteLabels', (labelsData, thunkAPI) => {
    const {term_id} = labelsData;
    try {
        return API.post(namespace + `zenboards_label/${term_id}`)
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Label removed successfully', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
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
});