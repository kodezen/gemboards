import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, getInitialCardData, makeRequest, namespace } from "@ZUtils/helper";
import { showNotification } from "../notificationSlice/notificationSlice";
import { __ } from "@wordpress/i18n";
import { createColumn, deleteColumn, getAllColumns, updateColumn } from "./columns/columns";
import { archiveCard, createCard, deleteCard } from "./cards/cards";

export const getAllBoards = createAsyncThunk('contentManager/getAllBoards', async (_, thunkAPI) => {
    try {
        const response = await API.get(`${namespace}boards`)
        return response.data;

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

export const getBoard = createAsyncThunk('contentManager/getBoard', async (boardId, thunkAPI) => {
    try {
        const response = await API.get(`${namespace}boards/${boardId}`)
        return response.data;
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

export const deleteBoard = createAsyncThunk('contentManager/deleteBoard', (id, thunkAPI) => {
    try {
        return makeRequest('delete_board', { id })
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Board deleted successfully', 'zenboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return id;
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
                if (res?.success) {
                    thunkAPI.dispatch(
                        showNotification({
                            message: __('Board created successfully', 'zenboards'),
                            isShow: true,
                            type: 'success',
                        })
                    );
                }
                return {...res, board_title: res.title, board_slug: res.slug};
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

export const updateBoard = createAsyncThunk('contentManager/updateBoard', (boardData, thunkAPI) => {
    try {
        return makeRequest('create_board', boardData)
            .then((res) => {
                if (res?.success) {
                    thunkAPI.dispatch(
                        showNotification({
                            message: __('Board updated successfully', 'zenboards'),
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
        columns: [],
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            // board management
            .addCase(getAllBoards.fulfilled, (state, action) => {
                state.data = action.payload;
            })
            .addCase(getBoard.fulfilled, (state, action) => {
                if (!state.data.length) {
                    state.data = [action.payload];
                    return;
                }
                state.data = state.data.map((item) => {
                    if (parseInt(item.board_id) === parseInt(action.payload.board_id)) {
                        return { ...item, ...action.payload };
                    }
                    return item;
                })
            })
            .addCase(createBoard.fulfilled, (state, action) => {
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
            .addCase(updateColumn.fulfilled, (state, action) => {
                state.columns = state.columns.map((item) => {
                    if (parseInt(item.id) === parseInt(action.payload.id)) {
                        return { ...item, ...action.payload };
                    }
                    return item;
                });
            })
            .addCase(deleteColumn.fulfilled, (state, action) => {
                state.columns = state.columns.filter((item) => item.id !== action.payload);
            })

            // card management
            /**
             * create card instantly without waiting for the ajax response
             */
            .addCase(createCard.pending, (state, action) => {
                const cardData = action.meta.arg;
                const newCard = getInitialCardData(cardData); // Local format of the card

                const foundBoard = state.data.find(b => b.board_id === cardData.board_id);
                if (!foundBoard) return;

                // Add the new card to the specific column
                foundBoard.columns = foundBoard.columns.map((column) => {
                    if (parseInt(column.id) === parseInt(cardData.column_id)) {
                        return {
                            ...column,
                            cards: [...(column.cards ?? []), newCard],
                        };
                    }
                    return column;
                });
            })

            /**
             * update card when the ajax response will be fulfilled
             */
            .addCase(createCard.fulfilled, (state, action) => {
                const { columnId, res: newCard, boardId, cardData } = action.payload;

                const foundBoard = state.data.find(b => b.board_id === boardId);
                if (!foundBoard) return;                

                // Replace the temporary card (matched by id) with the real card
                foundBoard.columns = foundBoard.columns.map((column) => {
                    if (parseInt(column.id) === parseInt(columnId)) {
                        return {
                            ...column,
                            cards: column.cards.map((card) => {
                                if (card.id === cardData.id) {                                    
                                    return { ...newCard, title: newCard.post_title, id: newCard.id }; // Ensure title and id is mapped
                                }
                                return card;
                            }),
                        };
                    }
                    return column;
                });
            })

            /**
             * remove card when the ajax response will be rejected. just makes a fallback
             */
            .addCase(createCard.rejected, (state, action) => {
                const cardData = action.meta.arg;
                const tempId = cardData.id;

                const foundBoard = state.data.find(b => b.board_id === cardData.board_id);
                if (!foundBoard) return;

                // Remove the temporary card from the column
                foundBoard.columns = foundBoard.columns.map((column) => {
                    if (parseInt(column.id) === parseInt(cardData.column_id)) {
                        return {
                            ...column,
                            cards: column.cards.filter(card => card.id !== tempId),
                        };
                    }
                    return column;
                });
            })


            .addCase(deleteCard.fulfilled, (state, action) => {
                const { res, cardId, columnId, boardId } = action.payload;

                const board = state.data.find(b => b.board_id === boardId);
                if (!board) return;

                board.columns = board.columns.map((column) => {
                    if (parseInt(column.id) === parseInt(columnId)) {
                        return {
                            ...column,
                            cards: column.cards.filter(c => c.id !== cardId),
                        };
                    }
                    return column;
                });
            })
            .addCase(archiveCard.fulfilled, (state, action) => {
                const { res, cardId, columnId, boardId } = action.payload;

                const board = state.data.find(b => b.board_id === boardId);
                if (!board) return;

                board.columns = board.columns.map((column) => {
                    if (parseInt(column.id) === parseInt(columnId)) {
                        return {
                            ...column,
                            cards: column.cards.filter(c => c.id !== cardId),
                        };
                    }
                    return column;
                });
            })
    },
})


export default boardSlice.reducer;