import { __ } from "@wordpress/i18n";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { API } from "@ZBUtils/helper";
import { showNotification } from "@ZBRedux/slices/notificationSlice/notificationSlice";

export const createSprint = createAsyncThunk('zenBoards/createSprint', (formData, thunkAPI) => {
    try {
        return API.post('zenboards-pro/v1/sprints', formData)
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Sprint created successfully', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return {res: res.data, board_id: formData.board_id};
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

export const startSprint = createAsyncThunk('zenBoards/startSprint', (formData, thunkAPI) => {
    try {
        return API.post(`zenboards-pro/v1/sprints/${formData.id}/start`, formData)
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Sprint started', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return {sprint_id: formData.id, board_id: formData.board_id};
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

export const updateSprint = createAsyncThunk('zenBoards/updateSprint', (formData, thunkAPI) => {
    try {
        return API.put(`zenboards-pro/v1/sprints/${formData.id}`, formData)
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Sprint updated', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return {sprint_id: formData.id, board_id: formData.board_id, res: res.data};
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

export const deleteSprint = createAsyncThunk('zenBoards/deleteSprint', (formData, thunkAPI) => {
    try {
        return API.delete(`zenboards-pro/v1/sprints/${formData.id}`)
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Sprint deleted', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return {sprint_id: formData.id, board_id: formData.board_id};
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
