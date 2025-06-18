import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { makeRequest } from "@ZUtils/helper";
import { showNotification } from "../notificationSlice/notificationSlice";
import { __ } from "@wordpress/i18n";

export const getAllBoards = createAsyncThunk('contentManager/getAllBoards', (_, thunkAPI) => {
    try {
        return makeRequest('get_boards')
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

export const getBoard = createAsyncThunk('contentManager/getBoard', (boardId, thunkAPI) => {
    try {
        return makeRequest(`get_board`, {id: boardId})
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

export const createBoard = createAsyncThunk('contentManager/createBoard', (boardData, thunkAPI) => {
    try {
        return makeRequest('create_board', boardData)
            .then((res) => {
                console.log({res});
                if (res?.success) {
                    thunkAPI.dispatch(
                        showNotification({
                            message: __('Board created successfully', 'zenboards'),
                            isShow: true,
                            type: 'success',
                        })
                    );
                }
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

const boardSlice = createSlice({
    name: 'boards',
    initialState: {
        data: [],
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllBoards.fulfilled, (state, action) => {
                state.data = action.payload;
            })
            .addCase(getBoard.fulfilled, (state, action) => {
                state.data = [action.payload];
            })
            .addCase(createBoard.fulfilled, (state, action) => {
                state.data =  [...state.data, action.payload];
            });
    },
})


export default boardSlice.reducer;