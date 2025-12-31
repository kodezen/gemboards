import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { current_user_id, makeRequest } from "@GemBoardsUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@GemBoardsRedux/slices/notificationSlice/notificationSlice";

export const getDashboardTasks = createAsyncThunk('gemboards/getDashboardTasks', (_, thunkAPI) => {
    try {
        return makeRequest('get_dashboard_tasks', { user_id: current_user_id })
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

const tasksSlice = createSlice({
    name: 'tasks',
    initialState: {
        data: [],
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            // tasks management
            .addCase(getDashboardTasks.fulfilled, (state, action) => {
                state.data = action.payload;
            })
    }
});

export default tasksSlice.reducer;