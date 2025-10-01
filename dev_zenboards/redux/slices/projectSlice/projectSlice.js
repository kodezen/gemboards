import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { handleSliceError, makeRequest } from "@ZUtils/helper";
import { __ } from "@wordpress/i18n";

export const createProject = createAsyncThunk('zenBoards/createProject', async (formData, thunkAPI) => {
    return await makeRequest('create_project', formData)
        .then((res) => res)
        .catch((error) => handleSliceError(thunkAPI, error));
});

export const getProjects = createAsyncThunk('zenBoards/getProjects', async (_, thunkAPI) => {
    return await makeRequest('get_projects')
        .then((res) => res)
        .catch((error) => handleSliceError(thunkAPI, error));
});

const tasksSlice = createSlice({
    name: 'projects',
    initialState: {
        data: [],
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder

            .addCase(createProject.fulfilled, (state, action) => {
                const foundData = state.data.find(item => Number(item.id) === Number(action.payload.id));
                if (!foundData) {
                    state.data = [...state.data, action.payload];
                    return;
                }

                state.data = state.data.map(item => {
                    if (Number(item.id) === Number(action.payload.id)) {
                        return action.payload;
                    }
                    return item;
                });
            })
            .addCase(getProjects.fulfilled, (state, action) => {
                state.data = action.payload;
            })
    }
});

export default tasksSlice.reducer;