import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { __ } from "@wordpress/i18n";
import { API, handleSliceError, handleSliceSuccess, namespace } from "@ZUtils/helper";
export const signIn = createAsyncThunk('zenboards/user_login', async (formData, thunkAPI) => {
    try {
        const response = await API.post(`${namespace}user_login`, formData)
        if (response.status === 201) {
            handleSliceSuccess(thunkAPI, "Login successful");
            return response.data;
        }
    } catch (error) {
        return handleSliceError(thunkAPI, error)
    }
});

export const signUp = createAsyncThunk('zenboards/user_registration', async (formData, thunkAPI) => {
    try {
        const response = await API.post( `${namespace}user_registration` , formData)
        if (response.status === 201) {
            handleSliceSuccess(thunkAPI, "Registration successful");
            return response.data;
        }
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