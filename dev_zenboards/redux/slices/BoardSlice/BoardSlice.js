import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, getColumnData, getInitialCardData, makeRequest, namespace, rest_url } from "@ZUtils/helper";
import { showNotification } from "../notificationSlice/notificationSlice";
import { __ } from "@wordpress/i18n";
import { createColumn, deleteColumn, updateColumn } from "./columns/columns";
import { archiveCard, createCard, deleteCard, updateCard } from "./cards/cards";
import { addMemberToBoard, getMemberListOfBoard, removeMemberFromBoard } from "./boardMember/boardMember";
import { addMemberToCard, removeMemberFromCard } from "./cardMember/cardMember";

export const getAllWpUsers = createAsyncThunk('zenBoards/getAllWpUsers', async (_, thunkAPI) => {
    try {
        const response = await API.get(`${rest_url}wp/v2/users`);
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

export const getAllBoards = createAsyncThunk('zenBoards/getAllBoards', async (_, thunkAPI) => {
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

export const getBoard = createAsyncThunk('zenBoards/getBoard', async (boardId, thunkAPI) => {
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

export const deleteBoard = createAsyncThunk('zenBoards/deleteBoard', (id, thunkAPI) => {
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

export const createBoard = createAsyncThunk('zenBoards/createBoard', (boardData, thunkAPI) => {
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
                return { ...res, board_title: res.title, board_slug: res.slug, board_id: res.id, columns: [] };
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

export const updateBoard = createAsyncThunk('zenBoards/updateBoard', (boardData, thunkAPI) => {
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
                state.data = state.data.filter((item) => item.board_id !== action.payload);
            })

            // column management
            /**
             * create column instantly without waiting for the ajax response
            */
            .addCase(createColumn.pending, (state, action) => {
                const columnData = action.meta.arg;
                const newColumnData = getColumnData(columnData);

                const foundBoard = state.data.find((item) => item.board_id === columnData.board_id);
                if (!foundBoard) return;

                // Optimistically add the new column with a temporary ID
                foundBoard.columns = [...foundBoard.columns, newColumnData];
            })

            /**
             * replace temporary column with actual column data after successful creation
             */
            .addCase(createColumn.fulfilled, (state, action) => {
                const { res, tempId } = action.payload;

                const foundBoard = state.data.find((item) => item.board_id === res.board_id);
                if (!foundBoard) return;

                // Replace the optimistically added column with the server response
                foundBoard.columns = foundBoard.columns.map((column) => {
                    if (column.id === tempId) {
                        return { ...res, cards: [] };
                    }
                    return column;
                });
            })

            /**
             * remove temporary column if creation failed
             */
            .addCase(createColumn.rejected, (state, action) => {
                const columnData = action.meta.arg;
                const newColumnData = getColumnData(columnData);

                const foundBoard = state.data.find((item) => item.board_id === columnData.board_id);
                if (!foundBoard) return;

                // Rollback: remove the column that was added optimistically
                foundBoard.columns = foundBoard.columns.filter((column) => column.id !== newColumnData.id);
            })


            .addCase(updateColumn.fulfilled, (state, action) => {
                const { board_id, res } = action.payload;

                const foundBoard = state.data.find((item) => item.board_id === board_id);
                if (!foundBoard) return;

                foundBoard.columns = foundBoard.columns.map((item) => {
                    if (parseInt(item.id) === parseInt(res.id)) {
                        return { ...item, ...res };
                    }
                    return item;
                });
            })
            .addCase(deleteColumn.fulfilled, (state, action) => {
                const { board_id, column_id } = action.payload;

                const foundBoard = state.data.find((item) => item.board_id === board_id);
                if (!foundBoard) return;

                foundBoard.columns = foundBoard.columns.filter((item) => item.id !== column_id);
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
                                    return newCard; // Ensure title and id is mapped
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
            .addCase(updateCard.fulfilled, (state, action) => {
                const { data, cardData } = action.payload;

                const board = state.data.find(b => b.board_id === cardData.card_data.board_id);
                if (!board) return;

                board.columns = board.columns.map((column) => {
                    if (parseInt(column.id) === parseInt(cardData.card_data.column_id)) {
                        return {
                            ...column,
                            cards: column.cards.map(item => {
                                if (item.task_id === data.task_id) {
                                    return { ...item, ...data };
                                }
                                return item;
                            }),
                        };
                    }
                    return column;
                });
            })

            /**
             * Board Member management
             */
            .addCase(addMemberToBoard.fulfilled, (state, action) => {
                const { res, board_id } = action.payload;

                const board = state.data.find(b => b.board_id === board_id);
                if (!board) return;

                state.data = state.data.map((item) => {
                    if (parseInt(item.board_id) === parseInt(board_id)) {
                        return {
                            ...item,
                            board_assignee: [...(item?.board_assignee ?? []), res],
                        };
                    }
                    return item;
                });
            })

            .addCase(removeMemberFromBoard.fulfilled, (state, action) => {
                const { res, board_id } = action.payload;

                const board = state.data.find(b => b.board_id === board_id);
                if (!board) return;

                state.data = state.data.map((item) => {
                    if (parseInt(item.board_id) === parseInt(board_id)) {
                        return {
                            ...item,
                            board_assignee: item.board_assignee.filter(item => item.id !== res.user_id),
                        };
                    }
                    return item;
                });
            })

            .addCase(getMemberListOfBoard.fulfilled, (state, action) => {
                const { res, board_id } = action.payload;

                const board = state.data.find(b => parseInt(b.board_id) === parseInt(board_id));
                if (!board) return;

                state.data = state.data.map((item) => {
                    if (parseInt(item.board_id) === parseInt(board_id)) {
                        return {
                            ...item,
                            board_assignee: [...(item?.board_assignee ?? []), ...res],
                        };
                    }
                    return item;
                });
            })

            /**
             * add Card Member management
             * @flexible full immutability
             */
            .addCase(addMemberToCard.fulfilled, (state, action) => {
                const { res, board_id, column_id, card_id } = action.payload;

                state.data = state.data.map(board => {
                    if (parseInt(board.board_id) !== parseInt(board_id)) return board;

                    return {
                        ...board,
                        columns: board.columns.map(column => {
                            if (parseInt(column.id) !== parseInt(column_id)) return column;

                            return {
                                ...column,
                                cards: column.cards.map(card => {
                                    if (parseInt(card.id) !== parseInt(card_id)) return card;

                                    return {
                                        ...card,
                                        assignee: [...(card?.assignee ?? []), res],
                                    };
                                }),
                            };
                        }),
                    };
                });
            })

            /**
              * remove Card Member management
              * @flexible full immutability
              */
            .addCase(removeMemberFromCard.fulfilled, (state, action) => {
                const { res, board_id, column_id, card_id } = action.payload;

                state.data = state.data.map(board => {
                    if (parseInt(board.board_id) !== parseInt(board_id)) return board;

                    return {
                        ...board,
                        columns: board.columns.map(column => {
                            if (parseInt(column.id) !== parseInt(column_id)) return column;

                            return {
                                ...column,
                                cards: column.cards.map(card => {
                                    if (parseInt(card.id) !== parseInt(card_id)) return card;

                                    return {
                                        ...card,
                                        assignee: card.assignee.filter(assignee => assignee.id !== res.user_id),
                                    };
                                }),
                            };
                        }),
                    };
                });
            });

    },
})


export default boardSlice.reducer;