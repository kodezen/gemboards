import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { makeRequest } from "@ZUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@ZRedux/slices/notificationSlice/notificationSlice";

export const getAllColumns = createAsyncThunk('contentManager/getAllColumns', (_, thunkAPI) => {
    try {
        return makeRequest('get_columns')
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
