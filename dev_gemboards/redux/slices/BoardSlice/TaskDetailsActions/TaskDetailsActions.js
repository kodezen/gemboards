import { __ } from "@wordpress/i18n";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { API, makeRequest, namespace } from "@GemBoardsUtils/helper";
import { showNotification } from "@GemBoardsRedux/slices/notificationSlice/notificationSlice";

export const setTaskPriority = createAsyncThunk('gemboards/setTaskPriority', (priorityData, thunkAPI) => {
    try {
        return makeRequest('set_task_priority', { task_id: priorityData.task_id, priority: priorityData.priority })
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Priority updated successfully', 'gemboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return { res, board_id: priorityData.board_id, column_id: priorityData.column_id, task_id: priorityData.task_id, priority: priorityData.priority, sprint_id: priorityData.sprint_id };
            });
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
}
);

export const updateTaskLabels = createAsyncThunk('gemboards/updateTaskLabels', (labelsData, thunkAPI) => {
    const { payloadData, column_id, task_id, board_id } = labelsData;
    try {
        return API.post(namespace + `gemboards_task/${task_id}`, payloadData)
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Labels updated successfully', 'gemboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return { res: res.data.card_data.labels, board_id, column_id, task_id };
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

export const createLabel = createAsyncThunk('gemboards/createLabel', (labelsData, thunkAPI) => {
    const { payloadData, board_id, column_id, task_id } = labelsData;
    try {
        return API.post(namespace + `gemboards_label`, payloadData)
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Label created successfully', 'gemboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return { res, board_id, column_id, task_id };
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

export const deleteLabel = createAsyncThunk('gemboards/deleteLabel', (labelsData, thunkAPI) => {
    const { label_id, board_id } = labelsData;
    try {
        return API.delete(namespace + `gemboards_label/${label_id}`, { force: true })
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Label removed successfully', 'gemboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return { res, board_id, label_id };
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