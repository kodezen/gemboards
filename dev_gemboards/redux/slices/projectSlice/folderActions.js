import { createAsyncThunk } from "@reduxjs/toolkit";
import { handleSliceError, makeRequest } from "@GemBoardsUtils/helper";
import { __ } from "@wordpress/i18n";

export const createFolder = createAsyncThunk('zenBoards/createFolder', async (formData, thunkAPI) => {
    return await makeRequest('create_folder', formData)
        .then((res) => res)
        .catch((error) => handleSliceError(thunkAPI, error));
});

export const getFolders = createAsyncThunk('zenBoards/getFolders', async (_, thunkAPI) => {
    return await makeRequest('get_folders')
        .then((res) => res)
        .catch((error) => handleSliceError(thunkAPI, error));
});

export const getFolder = createAsyncThunk('zenBoards/getFolder', async (id, thunkAPI) => {
    return await makeRequest('get_folder', {id})
        .then((res) => res)
        .catch((error) => handleSliceError(thunkAPI, error));
});

export const deleteFolder = createAsyncThunk('zenBoards/deleteFolder', async (id, thunkAPI) => {
    return await makeRequest('delete_folder', { id })
        .then((res) => id)
        .catch((error) => handleSliceError(thunkAPI, error));
});
