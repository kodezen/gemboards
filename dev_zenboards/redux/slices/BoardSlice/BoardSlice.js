import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { makeRequest } from "@ZUtils/helper";

export const getAllBoards = createAsyncThunk('contentManager/getAllBoards', (_, thunkAPI) => {
    try {
        return makeRequest('get_boards')
            .then((res) => {
                console.log({res});
                return res;
            })
    } catch (error) {
        thunkAPI.dispatch(
            showNotification({
                message: error?.response?.data?.message ?? error.message,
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
                return res;
            })
    } catch (error) {
        thunkAPI.dispatch(
            showNotification({
                message: error?.response?.data?.message ?? error.message,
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
            .addCase(createBoard.fulfilled, (state, action) => {
                state.data =  [...state.data, action.payload];
            });
    },
})


export default boardSlice.reducer;