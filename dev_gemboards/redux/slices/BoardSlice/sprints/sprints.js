import { __ } from "@wordpress/i18n";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { API } from "@GemBoardsUtils/helper";
import { showNotification } from "@GemBoardsRedux/slices/notificationSlice/notificationSlice";

export const createSprint = createAsyncThunk('gemboards/createSprint', (formData, thunkAPI) => {
    try {
        return API.post('gemboards-pro/v1/sprints', formData)
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Sprint created successfully', 'gemboards'),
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

export const startSprint = createAsyncThunk('gemboards/startSprint', (formData, thunkAPI) => {
    try {
        return API.post(`gemboards-pro/v1/sprints/${formData.id}/start`, formData)
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Sprint started', 'gemboards'),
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

export const completeSprint = createAsyncThunk('gemboards/completeSprint', (formData, thunkAPI) => {
    try {
        let params = {
            move_cards: formData.move_cards
        };

        if(formData.sprint_id) params.sprint_id = formData.sprint_id;
        if(formData.new_sprint_title) params.new_sprint_title = formData.new_sprint_title;

        return API.post(`gemboards-pro/v1/sprints/${formData.current_sprint_id}/complete`, params)
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Sprint started', 'gemboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return {sprint_id: formData.sprint_id ?? 0, board_id: formData.board_id, current_sprint_id: formData.current_sprint_id, move_cards: formData.move_cards};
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

export const updateSprint = createAsyncThunk('gemboards/updateSprint', (formData, thunkAPI) => {
    try {
        return API.put(`gemboards-pro/v1/sprints/${formData.id}`, formData)
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Sprint updated', 'gemboards'),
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

export const deleteSprint = createAsyncThunk('gemboards/deleteSprint', (formData, thunkAPI) => {
    try {
        return API.delete(`gemboards-pro/v1/sprints/${formData.id}`)
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Sprint deleted', 'gemboards'),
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
