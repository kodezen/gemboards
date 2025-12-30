import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { __ } from "@wordpress/i18n";
import { API, handleSliceError, handleSliceSuccess, makeRequest, namespace } from "@GemBoardsUtils/helper";
export const signIn = createAsyncThunk('gemboards/user_login', async (formData, thunkAPI) => {
    try {
        const response = await makeRequest(`user_login`, formData);
        window.GemBoardsGlobal.current_user_id = response.user_id;
        handleSliceSuccess(thunkAPI, "Login successful");
        return response.user_id;
    } catch (error) {
        return handleSliceError(thunkAPI, error)
    }
});

export const signUp = createAsyncThunk('gemboards/user_registration', async (formData, thunkAPI) => {
    try {
        const response = await makeRequest( `user_registration` , formData);
        handleSliceSuccess(thunkAPI, "Registration successful");
        return response.data;
    } catch (error) {
        return handleSliceError(thunkAPI, error)
    }
});

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        data: [],
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            .addCase(signIn.fulfilled, (state, action) => {
                state.data = [...state.data, action.payload];
            })
            .addCase(signUp.fulfilled, (state, action) => {
                state.data = [...state.data, action.payload];
            })
    },
})


export default authSlice.reducer;