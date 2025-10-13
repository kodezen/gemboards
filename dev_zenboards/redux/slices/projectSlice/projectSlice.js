import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { handleSliceError, makeRequest } from "@ZUtils/helper";
import { __ } from "@wordpress/i18n";
import { createFolder, deleteFolder, getFolders } from "./folderActions";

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

export const deleteProject = createAsyncThunk('zenBoards/deleteProject', async (id, thunkAPI) => {
    return await makeRequest('delete_project', { id })
        .then((res) => id)
        .catch((error) => handleSliceError(thunkAPI, error));
});

const tasksSlice = createSlice({
    name: 'projects',
    initialState: {
        data: [],
        folders: []
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            // project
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
            .addCase(deleteProject.fulfilled, (state, action) => {
                state.data = state.data.filter(item => Number(item.id) !== Number(action.payload));
            })
            // Folder
            .addCase(createFolder.fulfilled, (state, action) => {
                const foundData = state.folders.find(item => Number(item.id) === Number(action.payload.id));
                if (!foundData) {
                    state.folders = [...state.folders, action.payload];
                    return;
                }

                state.folders = state.folders.map(item => {
                    if (Number(item.id) === Number(action.payload.id)) {
                        return action.payload;
                    }
                    return item;
                });
            })
            .addCase(getFolders.fulfilled, (state, action) => {
                state.folders = action.payload;
            })
            .addCase(deleteFolder.fulfilled, (state, action) => {
                state.folders = state.folders.filter(item => Number(item.id) !== Number(action.payload));
            })
    }
});

export default tasksSlice.reducer;