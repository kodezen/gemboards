import { createAsyncThunk, createSlice, current } from "@reduxjs/toolkit";
import { API, current_user_id, getColumnData, getInitialCardData, makeRequest, namespace, rest_url } from "@ZBUtils/helper";
import { showNotification } from "../notificationSlice/notificationSlice";
import { __ } from "@wordpress/i18n";
import { createColumn, deleteColumn, updateColumn } from "./columns/columns";
import { archiveCard, createCard, deleteCard, updateCard } from "./cards/cards";
import { addMemberToBoard, getMemberListOfBoard, removeMemberFromBoard } from "./boardMember/boardMember";
import { addMemberToCard, removeMemberFromCard } from "./cardMember/cardMember";
import { addTaskComment } from "./comments/comments";
import { addCheckListInCard, deleteCheckListInCard, toggleCheckListItem } from "./checkList/checkList";
import { createLabel, deleteLabel, updateTaskLabels } from "./TaskDetailsActions/TaskDetailsActions";
import { deleteProject } from "../projectSlice/projectSlice";

export const getAllWpUsers = createAsyncThunk('zenBoards/getAllWpUsers', async (_, thunkAPI) => {
    if(current_user_id === "0" || !current_user_id) return;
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
    if(current_user_id === "0" || !current_user_id) return;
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

export const getBoard = createAsyncThunk('zenBoards/getBoard', async (params, thunkAPI) => {
    try {
        const boardId = typeof params === 'object' ? params.boardId : params;
        const filters = typeof params === 'object' ? params : {};
        
        let queryParams = '';
        if (filters.stage) queryParams += `&stage=${filters.stage}`;
        if (filters.search) queryParams += `&search=${filters.search}`;
        if (filters.assignee_ids) queryParams += `&assignee_ids=${filters.assignee_ids}`;
        
        const url = `${namespace}boards/${boardId}${queryParams ? '?' + queryParams.substring(1) : ''}`;
        const response = await API.get(url);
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
        return makeRequest('update_board', boardData)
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
        isDrawerOpen: false,
    },
    reducers: {
        openBoardDrawer: (state, action) => {
            state.isDrawerOpen = action.payload;
        }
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
                    if (Number(item.board_id) === Number(action.payload.board_id)) {
                        return { ...item, ...action.payload };
                    }
                    return item;
                })
            })
            .addCase(createBoard.fulfilled, (state, action) => {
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
            .addCase(updateBoard.fulfilled, (state, action) => {
                state.data = state.data.map((item) => 
                    Number(item?.id) === Number(action.payload.id) || Number(item?.board_id) === Number(action.payload.id)
                        ? { ...item, ...action.payload, id: action.payload.id }
                        : item
                );
            })
            .addCase(deleteBoard.fulfilled, (state, action) => {
                state.data = state.data.filter((item) => item.board_id !== action.payload);
            })
            .addCase(deleteProject.fulfilled, (state, action) => {
                const deletedProjectId = action.payload;
                state.data = state.data.filter((board) => Number(board.project_id) !== Number(deletedProjectId));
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
                    if (Number(item.id) === Number(res.id)) {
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

            // // card management
            // /**
            //  * create card instantly without waiting for the ajax response
            //  */
            // .addCase(createCard.pending, (state, action) => {
            //     const cardData = action.meta.arg;
            //     const newCard = getInitialCardData(cardData); // Local format of the card

            //     const foundBoard = state.data.find(b => Number(b.board_id) === Number(cardData?.board_id));
            //     console.log({foundBoard})
            //     if (!foundBoard) return;

            //     // Add the new card to the specific column
            //     foundBoard.columns = foundBoard.columns.map((column) => {
            //         if (Number(column.id) === Number(cardData.column_id)) {
            //             return {
            //                 ...column,
            //                 cards: [...(column.cards ?? []), newCard],
            //             };
            //         }
            //         return column;
            //     });
            //     console.log({foundBoard, newCard, cardData})

            //     state.data = state.data.map(item => {
            //         if(Number(item.board_id) === Number(boardId)) {
            //             return foundBoard;
            //         }
            //         return item;
            //     })
            // })

            // /**
            //  * update card when the ajax response will be fulfilled
            //  */
            // .addCase(createCard.fulfilled, (state, action) => {
            //     const { columnId, res: newCard, boardId, cardData } = action.payload;

            //     const foundBoard = state.data.find(b => Number(b.board_id) === Number(boardId));
            //     if (!foundBoard) return;

            //     // Replace the temporary card (matched by id) with the real card
            //     foundBoard.columns = foundBoard.columns.map((column) => {
            //         if (Number(column.id) === Number(columnId)) {
            //             return {
            //                 ...column,
            //                 cards: column.cards.map((card) => {
            //                     if (card.id === cardData.id) {
            //                         return { ...card, ...newCard }; // Ensure title and id is mapped
            //                     }
            //                     return card;
            //                 }),
            //             };
            //         }
            //         return column;
            //     });

            //     console.log({foundBoard, newCard, cardData})

            //     state.data = state.data.map(item => {
            //         if(Number(item.board_id) === Number(boardId)) {
            //             return foundBoard;
            //         }
            //         return item;
            //     })
            // })

            // /**
            //  * remove card when the ajax response will be rejected. just makes a fallback
            //  */
            // .addCase(createCard.rejected, (state, action) => {
            //     const cardData = action.meta.arg;
            //     const tempId = cardData.id;

            //     const foundBoard = state.data.find(b => b.board_id === cardData.board_id);
            //     if (!foundBoard) return;

            //     // Remove the temporary card from the column
            //     foundBoard.columns = foundBoard.columns.map((column) => {
            //         if (Number(column.id) === Number(cardData.column_id)) {
            //             return {
            //                 ...column,
            //                 cards: column.cards.filter(card => card.id !== tempId),
            //             };
            //         }
            //         return column;
            //     });
            // })

            // Card Management
            .addCase(createCard.pending, (state, action) => {
                const cardData = action.meta.arg;
                const newCard = getInitialCardData(cardData);

                const boardId = Number(cardData?.board_id);
                const foundBoardIndex = state.data.findIndex(b => Number(b.board_id) === boardId);
                if (foundBoardIndex === -1) return;

                const updatedColumns = state.data[foundBoardIndex].columns.map(column => {
                    if (Number(column.id) === Number(cardData.column_id)) {
                        return {
                            ...column,
                            cards: [...(column.cards || []), newCard],
                        };
                    }
                    return column;
                });

                // Replace board immutably
                state.data[foundBoardIndex] = {
                    ...state.data[foundBoardIndex],
                    columns: updatedColumns,
                };
            })

            .addCase(createCard.fulfilled, (state, action) => {
                const { columnId, res: newCard, boardId, cardData } = action.payload;

                const foundBoardIndex = state.data.findIndex(b => Number(b.board_id) === Number(boardId));
                if (foundBoardIndex === -1) return;

                const updatedColumns = state.data[foundBoardIndex].columns.map(column => {
                    if (Number(column.id) === Number(columnId)) {
                        return {
                            ...column,
                            cards: column.cards.map(card =>
                                card.id === cardData.id ? { ...card, ...newCard } : card
                            ),
                        };
                    }
                    return column;
                });

                state.data[foundBoardIndex] = {
                    ...state.data[foundBoardIndex],
                    columns: updatedColumns,
                };
            })

            .addCase(createCard.rejected, (state, action) => {
                const cardData = action.meta.arg;
                const boardId = Number(cardData.board_id);
                const foundBoardIndex = state.data.findIndex(b => Number(b.board_id) === boardId);
                if (foundBoardIndex === -1) return;

                const updatedColumns = state.data[foundBoardIndex].columns.map(column => {
                    if (Number(column.id) === Number(cardData.column_id)) {
                        return {
                            ...column,
                            cards: column.cards.filter(card => card.id !== cardData.id),
                        };
                    }
                    return column;
                });

                state.data[foundBoardIndex] = {
                    ...state.data[foundBoardIndex],
                    columns: updatedColumns,
                };
            })



            .addCase(deleteCard.fulfilled, (state, action) => {
                const { res, cardId, columnId, boardId } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(boardId));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(columnId));
                if (!column) return;

                column.cards = column.cards.filter(card => card.id !== cardId);
            })

            .addCase(archiveCard.fulfilled, (state, action) => {
                const { res, cardId, columnId, boardId } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(boardId));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(columnId));
                if (!column) return;

                column.cards = column.cards.filter(card => card.id !== cardId);
            })

            .addCase(updateCard.fulfilled, (state, action) => {
                const { data, cardData } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(cardData.card_data.board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(cardData.card_data.column_id));
                if (!column) return;

                const card = column.cards.find(c => c.task_id === data.task_id);
                if (!card) return;

                Object.assign(card, data); // shallow merge of updated fields
            })


            /**
             * Board Member management
             */
            .addCase(addMemberToBoard.fulfilled, (state, action) => {
                const { res, board_id } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(board_id));
                if (!board) return;

                board.board_assignee = [res, ...(board.board_assignee ?? [])];
            })

            .addCase(removeMemberFromBoard.fulfilled, (state, action) => {
                const { res, board_id } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(board_id));
                if (!board) return;

                board.board_assignee = board.board_assignee.filter(item => item.id !== res.user_id);
            })

            .addCase(getMemberListOfBoard.fulfilled, (state, action) => {
                const { res, board_id } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(board_id));
                if (!board) return;

                const mergedMembers = [
                    ...(board.board_assignee ?? []),
                    ...res
                ];

                const uniqueMembers = Object.values(
                    mergedMembers.reduce((acc, member) => {
                        acc[member.id] = { ...acc[member.id], ...member };
                        return acc;
                    }, {})
                );

                board.board_assignee = uniqueMembers;
            })


            /**
             * add Card Member management
             */
            .addCase(addMemberToCard.fulfilled, (state, action) => {
                const { res, board_id, column_id, card_id } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.id) === Number(card_id));
                if (!card) return;

                card.assignee = [...(card?.assignee ?? []), res];
            })

            /**
              * remove Card Member management
              */
            .addCase(removeMemberFromCard.fulfilled, (state, action) => {
                const { res, board_id, column_id, card_id } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.id) === Number(card_id));
                if (!card) return;

                card.assignee = card.assignee.filter(assignee => assignee.id !== res.user_id);
            })

            /**
             * comment management
             */
            .addCase(addTaskComment.fulfilled, (state, action) => {
                const { res, board_id, column_id, task_id } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                if (!card) return;

                card.comments = [...card.comments, res];
            })
            /**
             * checklist
             * adding checkList in to card
             */
            .addCase(addCheckListInCard.fulfilled, (state, action) => {
                const { res, board_id, column_id, task_id } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                if (!card) return;
                card.checklist = [...card.checklist, res];
            })
            /**
             * checklist
             * removed checklist from card
             */
            .addCase(deleteCheckListInCard.fulfilled, (state, action) => {
                const { res, board_id, column_id, task_id, checklist_id } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                if (!card) return;

                card.checklist = card.checklist.filter(checkList => Number(checkList?.id) !== Number(checklist_id));
            })
            /**
             * checklist
             * toggling checklist from card that is_checked or not
             */
            .addCase(toggleCheckListItem.fulfilled, (state, action) => {
                const { res, board_id, column_id, task_id, checklist_id, is_checked } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                if (!card) return;

                const checklistItem = card.checklist.find(item => Number(item.id) === Number(checklist_id));
                if (checklistItem) {
                    checklistItem.is_checked = is_checked;
                }

            })
            /**
             * labels
             * Delete label from board
             */
            .addCase(deleteLabel.fulfilled, (state, action) => {
                const { res, board_id, label_id } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(board_id));
                if (!board) return;

                board.labels = board.labels.filter(label => Number(label.id) !== Number(label_id));
            })
            /**
             * labels
             * Create label into board
             */
            .addCase(createLabel.fulfilled, (state, action) => {
                const { res, board_id, column_id, task_id } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(board_id));
                if (!board) return;

                board.labels = [...board.labels, res];

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                if (!card) return;

                card.labels = [...card.labels, res];
            })
            /**
             * labels
             * Handles pending state for task label updates
             * Optimistically updates UI by applying label changes before API confirmation
             */
            .addCase(updateTaskLabels.pending, (state, action) => {
                const { board_id, column_id, task_id, payloadData: { zenboards_label } } = action.meta.arg;

                const board = state.data.find(b => Number(b.board_id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                if (!card) return;

                const newLabels = board.labels.filter(label => zenboards_label.includes(label.id));

                card.labels = newLabels;
            })
            /**
             * labels
            * Handles successful completion of task label update
            * Reconciles optimistic update with actual API response data
             */
            .addCase(updateTaskLabels.fulfilled, (state, action) => {
                const { res, board_id, column_id, task_id } = action.payload;

                const board = state.data.find(b => Number(b.board_id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                if (!card) return;

                card.labels = card.labels.map(label => {
                    if (Number(label.id) === Number(res.id)) {
                        return res;
                    }
                    return label
                });
            })
    },
})
export const { openBoardDrawer } = boardSlice.actions;
export default boardSlice.reducer;