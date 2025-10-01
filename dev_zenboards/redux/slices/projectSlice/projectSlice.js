import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { handleSliceError, makeRequest } from "@ZUtils/helper";
import { __ } from "@wordpress/i18n";

export const createProject = createAsyncThunk('zenBoards/createProject', async (formData, thunkAPI) => {
    return await makeRequest('create_project', formData)
        .then((res) => res)
        .catch((error) => handleSliceError(thunkAPI, error));
})

const tasksSlice = createSlice({
    name: 'projects',
    initialState: {
        data: [],
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            // tasks management
            .addCase(createProject.fulfilled, (state, action) => {
                state.data = [action.payload, ...state.data];
            })
    }
});

export default tasksSlice.reducer;