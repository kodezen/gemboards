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

export const getAllSprints = createAsyncThunk('zenBoards/getAllSprints', ({board_id, project_id}, thunkAPI) => {
    try {
        return API.get(`zenboards-pro/v1/sprints?project_id=${project_id}&board_id=${board_id}`)
            .then((res) => {
                return {res: res.data, board_id, project_id};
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