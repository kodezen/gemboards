import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { makeRequest } from "@ZUtils/helper";
import { showNotification } from "../notificationSlice/notificationSlice";
import { __ } from "@wordpress/i18n";
import { createColumn, getAllColumns } from "./columns/columns";
import { createCard } from "./cards/cards";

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
            // .addCase(getBoard.fulfilled, (state, action) => {
            //     state.data = [action.payload];
            // })
            .addCase(createBoard.fulfilled, (state, action) => {
                state.data =  [...state.data, action.payload];
            });
                state.data = [...state.data, action.payload];
            })
            .addCase(updateBoard.fulfilled, (state, action) => {
                state.data = state.data.map((item) => {
                    if (parseInt(item.id) === parseInt(action.payload.id)) {
                        return { ...item, ...action.payload };
                    }
                    return item;
                });
            })
            .addCase(deleteBoard.fulfilled, (state, action) => {
                state.data = state.data.filter((item) => item.id !== action.payload);
            })

            // column management
            .addCase(getAllColumns.fulfilled, (state, action) => {
                state.columns = action.payload;
            })
            .addCase(createColumn.fulfilled, (state, action) => {
                state.columns = [...state.columns, action.payload];
            })

            // card management
            .addCase(createCard.fulfilled, (state, action) => {
                const { column_id, res: newCard } = action.payload;

                state.columns = state.columns.map((column) => {
                    if (parseInt(column.id) === parseInt(column_id)) {
                        return {
                            ...column,
                            cards: [...column?.cards, newCard],
                        };
                    }
                    return column;
                });
            });
    },
})


export default boardSlice.reducer;