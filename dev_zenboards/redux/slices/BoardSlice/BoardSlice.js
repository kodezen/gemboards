import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { makeRequest2 } from "@ZUtils/helper";

export const getAllBoards = createAsyncThunk('contentManager/getAllBoards', (_, thunkAPI) => {
    try {
        return makeRequest2('get_boards')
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
    },
})


export default boardSlice.reducer;