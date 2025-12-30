import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, current_user_id, getColumnData, getInitialCardData, makeRequest, namespace } from "@GemBoardsUtils/helper";
import { showNotification } from "../notificationSlice/notificationSlice";
import { __ } from "@wordpress/i18n";
import { createColumn, deleteColumn, sortColumn, updateColumn } from "./columns/columns";
import { archiveCard, createCard, deleteCard, fetchCard, moveCard, sortCardOrder, updateCard } from "./cards/cards";
import { addMemberToBoard, removeMemberFromBoard } from "./boardMember/boardMember";
import { addMemberToCard, removeMemberFromCard } from "./cardMember/cardMember";
import { addTaskComment, deleteTaskComment, updateTaskComment } from "./comments/comments";
import { setTaskPriority, createLabel, deleteLabel, updateTaskLabels } from "./TaskDetailsActions/TaskDetailsActions";
import { deleteProject } from "../projectSlice/projectSlice";
import { completeSprint, createSprint, deleteSprint, startSprint, updateSprint } from "./sprints/sprints";

export const getAllBoards = createAsyncThunk('gemboards/getAllBoards', async (_, thunkAPI) => {
    if (current_user_id === "0" || !current_user_id) return;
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

export const getBoard = createAsyncThunk('gemboards/getBoard', async (params, thunkAPI) => {
    try {
        const boardId = typeof params === 'object' ? params.boardId : params;
        const filters = typeof params === 'object' ? params : {};

        let queryParams = '';
        if (filters.stage) queryParams += `&stage=${filters.stage}`;
        if (filters.search) queryParams += `&search=${filters.search}`;
        if (filters.assignee_ids) queryParams += `&assignee_ids=${filters.assignee_ids}`;
        if (filters.page) queryParams += `&page=${filters.page}`;
        const url = `${namespace}boards/${boardId}${queryParams ? '?' + queryParams.substring(1) : ''
            }`;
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

export const deleteBoard = createAsyncThunk('gemboards/deleteBoard', (id, thunkAPI) => {
    try {
        return makeRequest('delete_board', { id })
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Board deleted successfully', 'gemboards'),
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

export const createBoard = createAsyncThunk('gemboards/createBoard', (boardData, thunkAPI) => {
    try {
        return makeRequest('create_board', boardData)
            .then((res) => {
                if (res?.success) {
                    thunkAPI.dispatch(
                        showNotification({
                            message: __('Board created successfully', 'gemboards'),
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

export const updateBoard = createAsyncThunk('gemboards/updateBoard', (boardData, thunkAPI) => {
    try {
        return makeRequest('update_board', boardData)
            .then((res) => {
                if (res?.success) {
                    thunkAPI.dispatch(
                        showNotification({
                            message: __('Board updated successfully', 'gemboards'),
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
        scrumBoards: [],
        isDrawerOpen: false,
    },
    reducers: {
        openBoardDrawer: (state, action) => {
            state.isDrawerOpen = action.payload;
        },
        updateCardAttachment: (state, action) => {
            const payload = action.payload;

            // for backlog cards
            if (!payload?.sprint_id && !payload?.column_id) {
                const board = state.scrumBoards.find(b => Number(b.id) === Number(payload?.board_id));
                if (!board) return;

                board.backlog_cards = board.backlog_cards.map(c =>
                    Number(c.task_id) === Number(payload?.task_id) ? { ...c, attachments: payload?.attachments } : c
                );
                return;
            }

            // for sprint cards
            if (payload?.sprint_id) {
                const board = state.scrumBoards.find(b => Number(b.id) === Number(payload?.board_id));
                if (!board) return;

                const foundSprint = board.sprints.find(c => Number(c.id) === Number(payload?.sprint_id));
                if (!foundSprint) return;

                if (foundSprint.is_active) {
                    const foundColumn = board.columns.find(c => Number(c.id) === Number(payload?.column_id));
                    if (!foundColumn) return;

                    foundColumn.cards = foundColumn.cards.map(c =>
                        Number(c.task_id) === Number(payload?.task_id) ? { ...c, attachments: payload?.attachments } : c
                    );
                }

                foundSprint.cards = foundSprint.cards.map(c =>
                    Number(c.task_id) === Number(payload?.task_id) ? { ...c, attachments: payload?.attachments } : c
                );
                return;
            }

            const board = state.data.find(b => Number(b.id) === Number(payload?.board_id));
            if (!board) return;

            const column = board.columns.find(c => Number(c.id) === Number(payload?.column_id));
            if (!column) return;

            column.cards = column.cards.map(c =>
                Number(c.task_id) === Number(payload?.task_id) ? { ...c, attachments: payload?.attachments } : c
            );
        }
    },
    extraReducers: (builder) => {
        builder
            // board management
            .addCase(getAllBoards.fulfilled, (state, action) => {
                state.scrumBoards = action.payload.filter(item => item.board_type === 'scrum');
                state.data = action.payload.filter(item => item.board_type !== 'scrum');
            })
            .addCase(getBoard.fulfilled, (state, action) => {
                const isScrumBoard = action.payload?.board_type === 'scrum';
                const isLoadMore = action.meta.arg?.isLoadMore;
                const isInitialLoad = action.meta.arg?.isInitialLoad;

                const mergeColumns = (existingColumns, incomingColumns) => {
                    return existingColumns.map(col => {
                        const incomingCol = incomingColumns?.find(c => Number(c.id) === Number(col.id));
                        if (!incomingCol) return col;

                        const existingIds = new Set((col.cards || []).map(c => Number(c.id)));
                        const newCards = (incomingCol.cards || []).filter(c => !existingIds.has(Number(c.id)));

                        return {
                            ...col,
                            ...incomingCol,
                            cards: [...(col.cards || []), ...newCards]
                        };
                    });
                };

                if (isScrumBoard) {
                    if (!state.scrumBoards.length) {
                        state.scrumBoards = [action.payload];
                        return;
                    }

                    const foundScrum = state.scrumBoards.find(item => Number(item.id) === Number(action.payload.id));
                    if (!foundScrum) {
                        // Add newly fetched scrum board when not present
                        state.scrumBoards = [...state.scrumBoards, action.payload];
                        return;
                    }

                    state.scrumBoards = state.scrumBoards.map((item) => {
                        if (Number(item.id) === Number(action.payload.id)) {
                            if (isLoadMore && item.columns) {
                                const mergedColumns = mergeColumns(item.columns, action.payload.columns);
                                return { ...item, ...action.payload, columns: mergedColumns };
                            }
                            return { ...item, ...action.payload };
                        }
                        return item;
                    });
                    return;
                }

                if (!state.data.length) {
                    state.data = [action.payload];
                    return;
                }

                const foundData = state.data.find(item => Number(item.id) === Number(action.payload.id));
                if (!foundData) {
                    // Add newly fetched kanban board when not present
                    state.data = [...state.data, action.payload];
                    return;
                }
                
                state.data = state.data.map((item) => {
                    if (Number(item.id) === Number(action.payload.id)) {
                        if (isLoadMore && item.columns) {
                            const mergedColumns = mergeColumns(item.columns, action.payload.columns);
                            return { ...item, ...action.payload, columns: mergedColumns };
                        }
                        return { ...item, ...action.payload };
                    }
                    return item;
                });
            })
            .addCase(createBoard.fulfilled, (state, action) => {
                const isScrumBoard = action.payload?.board_type === 'scrum';

                if (isScrumBoard) {
                    const foundData = state.scrumBoards.find(item => Number(item.id) === Number(action.payload.id));
                    if (!foundData) {
                        state.scrumBoards = [...state.scrumBoards, action.payload];
                        return;
                    }

                    state.scrumBoards = state.scrumBoards.map(item => {
                        if (Number(item.id) === Number(action.payload.id)) {
                            return action.payload;
                        }
                        return item;
                    });
                }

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
                const isScrumBoard = action.payload?.board_type === 'scrum';

                if (isScrumBoard) {
                    state.scrumBoards = state.scrumBoards.map((item) =>
                        Number(item?.id) === Number(action.payload.id) || Number(item?.id) === Number(action.payload.id)
                            ? { ...item, ...action.payload, id: action.payload.id }
                            : item
                    );
                    return;
                }

                state.data = state.data.map((item) =>
                    Number(item?.id) === Number(action.payload.id) || Number(item?.id) === Number(action.payload.id)
                        ? { ...item, ...action.payload, id: action.payload.id }
                        : item
                );
            })
            .addCase(deleteBoard.fulfilled, (state, action) => {
                const allBoards = [...state.scrumBoards, ...state.data];
                const foundData = allBoards.find((item) => Number(item.id) === Number(action.payload));
                if (!foundData) return;

                if (foundData?.board_type === 'scrum') {
                    state.scrumBoards = state.scrumBoards.filter((item) => item.id !== action.payload);
                    return;
                }

                state.data = state.data.filter((item) => item.id !== action.payload);
            })
            .addCase(deleteProject.fulfilled, (state, action) => {
                const deletedProjectId = action.payload;
                state.data = state.data.filter((board) => Number(board.project_id) !== Number(deletedProjectId));
            })
            // Column management
            .addCase(createColumn.pending, (state, action) => {
                const columnData = action.meta.arg;
                const newColumnData = getColumnData(columnData);

                const allBoards = [...state.scrumBoards, ...state.data];
                const foundBoard = allBoards.find(board => Number(board.id) === Number(columnData.board_id));
                if (!foundBoard) return;

                if (foundBoard.board_type === 'scrum') {
                    const scrumBoard = state.scrumBoards.find((item) => Number(item.id) === Number(columnData.board_id));
                    if (!scrumBoard) return;

                    // Optimistically add the new column with a temporary ID
                    scrumBoard.columns = [...foundBoard.columns, newColumnData];
                    return;
                }

                const kanbanBoard = state.data.find((item) => Number(item.id) === Number(columnData.board_id));
                if (!kanbanBoard) return;

                // Optimistically add the new column with a temporary ID
                kanbanBoard.columns = [...foundBoard.columns, newColumnData];
            })
            .addCase(createColumn.fulfilled, (state, action) => {
                const { res, tempId } = action.payload;

                const allBoards = [...state.scrumBoards, ...state.data];
                const foundBoard = allBoards.find(board => Number(board.id) === Number(res.board_id));
                if (!foundBoard) return;

                if (foundBoard.board_type === 'scrum') {
                    const scrumBoard = state.scrumBoards.find((item) => Number(item.id) === Number(res.board_id));
                    if (!scrumBoard) return;

                    // Replace the optimistically added column with the server response
                    scrumBoard.columns = scrumBoard.columns.map((column) => {
                        if (column.id === tempId) {
                            return { ...res, cards: [] };
                        }
                        return column;
                    });
                    return;
                }

                const kanbanBoard = state.data.find((item) => Number(item.id) === Number(res.board_id));
                if (!kanbanBoard) return;

                // Replace the optimistically added column with the server response
                kanbanBoard.columns = kanbanBoard.columns.map((column) => {
                    if (column.id === tempId) {
                        return { ...res, cards: [] };
                    }
                    return column;
                });
            })
            .addCase(createColumn.rejected, (state, action) => {
                const columnData = action.meta.arg;
                const newColumnData = getColumnData(columnData);

                const foundScrumBoard = state.scrumBoards.find((item) => item.id === columnData.board_id);
                if (foundScrumBoard) {
                    foundScrumBoard.columns = foundScrumBoard.columns.filter((column) => Number(column.id) !== Number(newColumnData.id));
                    return;
                }

                const foundBoard = state.data.find((item) => item.id === columnData.board_id);
                if (!foundBoard) return;

                // Rollback: remove the column that was added optimistically
                foundBoard.columns = foundBoard.columns.filter((column) => column.id !== newColumnData.id);
            })
            .addCase(sortColumn.pending, (state, action) => {
                const { board_id, column_id, sort_order, sprint_id } = action.meta.arg;

                const allBoards = [...state.scrumBoards, ...state.data];
                const foundBoard = allBoards.find(board => Number(board.id) === Number(board_id));
                if (!foundBoard) return;

                if (foundBoard.board_type === 'scrum') {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                    if (!board) return;

                    board.columns = board.columns.map(column => {
                        if (Number(column.id) === Number(column_id)) {
                            return { ...column, sort_order };
                        }
                        return column;
                    })

                    board.columns.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));
                    return;
                }

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                // Save original state for rollback
                state.lastSort = {
                    board_id,
                    prevColumns: [...board.columns.map(c => ({ ...c }))],
                };

                // Update sort_order optimistically
                board.columns = board.columns.map(col => {
                    if (Number(col.id) === Number(column_id)) {
                        return { ...col, sort_order };
                    }
                    return col;
                });

                // Apply optimistic visual reordering
                board.columns.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));

                // Update global board data
                state.data = state.data.map(b =>
                    Number(b.board_id) === Number(board_id) ? board : b
                );
            })
            .addCase(sortColumn.fulfilled, (state, action) => {
                const { board_id, sort_order, column_id, sprint_id } = action.payload;

                const foundBoard = state.scrumBoards.find(board => Number(board.id) === Number(board_id));

                if (foundBoard.board_type === 'scrum') {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                    if (!board) return;

                    board.sprints = board.sprints.map(sprint => {
                        if (Number(sprint.id) === Number(column_id)) {
                            return { ...sprint, sort_order };
                        }
                        return sprint;
                    })

                    board.sprints.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));
                    return;
                }

                const kanbanBoard = state.data.find(
                    (item) => Number(item?.id) === Number(board_id)
                );

                if (!kanbanBoard) return;

                // Update sort_order for the matched column
                kanbanBoard.columns = kanbanBoard.columns.map((column) => {
                    if (Number(column?.id) === Number(column_id)) {
                        return { ...column, sort_order };
                    }
                    return column;
                });

                // 🔥 Sort columns based on sort_order
                kanbanBoard.columns = [...kanbanBoard.columns].sort(
                    (a, b) => Number(a.sort_order) - Number(b.sort_order)
                );

                // Update state immutably
                state.data = state.data.map((board) =>
                    Number(board.board_id) === Number(board_id) ? kanbanBoard : board
                );
            })
            .addCase(sortColumn.rejected, (state, action) => {
                const rollback = state.lastSort;
                if (!rollback) return;

                const { board_id, prevColumns } = rollback;

                const foundScrumBoard = state.scrumBoards.find((item) => Number(item.id) === Number(board_id));
                if (foundScrumBoard) {
                    foundScrumBoard.columns = prevColumns;

                    // Cleanup rollback info
                    delete state.lastSort;

                    // Update state immutably
                    state.scrumBoards = state.scrumBoards.map(b =>
                        Number(b.id) === Number(board_id) ? foundScrumBoard : b
                    );
                    return;
                }

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                // Restore previous column arrangement
                board.columns = prevColumns;

                // Cleanup rollback info
                delete state.lastSort;

                // Update state immutably
                state.data = state.data.map(b =>
                    Number(b.id) === Number(board_id) ? board : b
                );
            })
            .addCase(updateColumn.fulfilled, (state, action) => {
                const { board_id, res } = action.payload;

                const foundScrumBoard = state.scrumBoards.find((item) => Number(item.id) === Number(board_id));
                if (foundScrumBoard) {
                    const foundColumn = foundScrumBoard.columns.find((item) => Number(item.id) === Number(res.id));
                    if (!foundColumn) return;

                    // TODO: In the future, expand to support full column updates
                    foundColumn.title = res.title;
                    return;
                }

                const foundBoard = state.data.find((item) => item.id === board_id);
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

                const foundScrumBoard = state.scrumBoards.find((item) => Number(item.id) === Number(board_id));
                if (foundScrumBoard) {
                    foundScrumBoard.columns = foundScrumBoard.columns.filter((item) => Number(item.id) !== Number(column_id));
                    return;
                }

                const foundBoard = state.data.find((item) => Number(item.id) === Number(board_id));
                if (!foundBoard) return;

                foundBoard.columns = foundBoard.columns.filter((item) => Number(item.id) !== Number(column_id));
            })
            // Card Management
            .addCase(createCard.pending, (state, action) => {
                const cardData = action.meta.arg;
                const newCard = getInitialCardData(cardData);
                const boardId = Number(cardData?.board_id);

                const allBoards = [...state.scrumBoards, ...state.data];
                const foundBoard = allBoards.find(board => Number(board.id) === Number(boardId));
                if (!foundBoard) return;

                if (foundBoard.board_type === 'scrum') {

                    const isBacklogCard = !Boolean(cardData?.sprint_id) && !Boolean(cardData?.column_id);
                    if (isBacklogCard) {
                        const foundBoard = state.scrumBoards.find(board => Number(board.id) === Number(boardId));
                        if (!foundBoard) return;

                        foundBoard.backlog_cards = [...(foundBoard.backlog_cards || []), newCard];
                        return;
                    };

                    if (cardData.sprint_id) {
                        const foundBoard = state.scrumBoards.find(board => Number(board.id) === Number(boardId));
                        if (!foundBoard) return;

                        const foundSprint = foundBoard.sprints.find(sprint => Number(sprint.id) === Number(cardData.sprint_id));
                        if (!foundSprint) return;

                        if (foundSprint.is_active) {
                            const foundColumn = foundBoard.columns.find(column => Number(column.id) === Number(cardData.column_id));
                            if (!foundColumn) return;

                            foundColumn.cards = [...(foundColumn.cards || []), newCard];
                        }

                        foundSprint.cards = [...(foundSprint.cards || []), newCard];
                        return;
                    }
                }

                const foundBoardIndex = state.data.findIndex(b => Number(b.id) === boardId);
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

                const allBoards = [...state.scrumBoards, ...state.data];
                const foundBoard = allBoards.find(board => Number(board.id) === Number(boardId));
                if (!foundBoard) return;

                if (foundBoard.board_type === 'scrum') {

                    const isBacklogCard = !Boolean(newCard?.sprint_id) && !Boolean(newCard?.column_id);
                    const isBacklogSprintCard = newCard?.sprint_id !== 0;

                    if (isBacklogCard) {
                        const foundBoard = state.scrumBoards.find(board => Number(board.id) === Number(boardId));
                        if (!foundBoard) return;

                        const prev = foundBoard.backlog_cards || [];
                        const hasTemp = prev.some(card => card.id === cardData.id);
                        if (hasTemp) {
                            foundBoard.backlog_cards = prev.map(card => card.id === cardData.id ? { ...card, ...newCard } : card);
                        } else {
                            foundBoard.backlog_cards = [...prev, newCard];
                        }

                        return;
                    };

                    if (isBacklogSprintCard) {
                        const foundBoard = state.scrumBoards.find(board => Number(board.id) === Number(boardId));
                        if (!foundBoard) return;

                        const foundSprint = foundBoard.sprints.find(sprint => Number(sprint.id) === Number(newCard.sprint_id));
                        if (!foundSprint) return;

                        if (foundSprint?.is_active) {
                            const foundColumn = foundBoard.columns.find(column => Number(column.id) === Number(columnId));
                            if (!foundColumn) return;

                            foundColumn.cards = foundColumn.cards.map(card => card.id === cardData.id ? { ...card, ...newCard } : card);
                        }

                        foundSprint.cards = foundSprint.cards.map(card => card.id === cardData.id ? { ...card, ...newCard } : card);
                        return;
                    };
                }

                const foundBoardIndex = state.data.findIndex(b => Number(b.id) === Number(boardId));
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

                const allBoards = [...state.scrumBoards, ...state.data];
                const foundBoard = allBoards.find(board => Number(board.id) === Number(boardId));
                if (!foundBoard) return;

                if (foundBoard.board_type === 'scrum') {

                    if (cardData?.sprint_id === 0 && cardData?.column_id === 0) {
                        const foundBoard = state.scrumBoards.find(board => Number(board.id) === Number(boardId));
                        if (!foundBoard) return;

                        foundBoard.backlog_cards = foundBoard.backlog_cards.filter(card => card.id !== cardData.id);
                        return;
                    };

                    if (cardData.sprintId) {
                        const foundBoard = state.scrumBoards.find(board => Number(board.id) === Number(boardId));
                        if (!foundBoard) return;

                        const foundSprint = foundBoard.sprints.find(sprint => Number(sprint.id) === Number(cardData.sprintId));
                        if (!foundSprint) return;

                        if (foundSprint?.is_active) {
                            const foundColumn = foundBoard.columns.find(column => Number(column.id) === Number(cardData.column_id));
                            if (!foundColumn) return;

                            foundColumn.cards = foundColumn.cards.filter(card => card.id !== cardData.id);
                        }

                        foundSprint.cards = foundSprint.cards.filter(card => card.id !== cardData.id);
                        return;
                    }
                }

                const foundBoardIndex = state.data.findIndex(b => Number(b.id) === boardId);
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
            .addCase(fetchCard.fulfilled, (state, action) => {
                const { columnId, res: fetchedCard, boardId } = action.payload;

                const allBoards = [...state.scrumBoards, ...state.data];
                const foundBoard = allBoards.find(board => Number(board.id) === Number(boardId));
                if (!foundBoard) return;

                if (foundBoard.board_type === 'scrum') {

                    const isBacklogCard = !Boolean(fetchedCard?.sprint_id) && !Boolean(fetchedCard?.column_id);
                    const isBacklogSprintCard = fetchedCard?.sprint_id !== 0;

                    if (isBacklogCard) {
                        const foundBoard = state.scrumBoards.find(board => Number(board.id) === Number(boardId));
                        if (!foundBoard) return;

                        foundBoard.backlog_cards = foundBoard.backlog_cards.map(card => 
                            Number(card.id) === Number(fetchedCard.id) ? { ...card, ...fetchedCard } : card
                        );

                        return;
                    };

                    if (isBacklogSprintCard) {
                        const foundBoard = state.scrumBoards.find(board => Number(board.id) === Number(boardId));
                        if (!foundBoard) return;

                        const foundSprint = foundBoard.sprints.find(sprint => Number(sprint.id) === Number(fetchedCard.sprint_id));
                        if (!foundSprint) return;

                        if (foundSprint?.is_active) {
                            const foundColumn = foundBoard.columns.find(column => Number(column.id) === Number(columnId));
                            if (!foundColumn) return;

                            foundColumn.cards = foundColumn.cards.map(card => 
                                Number(card.id) === Number(fetchedCard.id) ? { ...card, ...fetchedCard } : card
                            );
                        }

                        foundSprint.cards = foundSprint.cards.map(card => 
                            Number(card.id) === Number(fetchedCard.id) ? { ...card, ...fetchedCard } : card
                        );
                        return;
                    };
                }

                const foundBoardIndex = state.data.findIndex(b => Number(b.id) === Number(boardId));
                if (foundBoardIndex === -1) return;

                const updatedColumns = state.data[foundBoardIndex].columns.map(column => {
                    if (Number(column.id) === Number(columnId)) {
                        return {
                            ...column,
                            cards: column.cards.map(card =>
                                Number(card.id) === Number(fetchedCard.id) ? { ...card, ...fetchedCard } : card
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
            .addCase(sortCardOrder.pending, (state, action) => {
                const { column_id, board_id, cards } = action.meta.arg;
                if (column_id === 0) return; //for backlog sprint cards

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                const column = board.columns?.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                // Save original order for rollback
                state.lastCardSort = {
                    board_id,
                    column_id,
                    prevCards: [...column.cards.map(c => ({ ...c }))],
                };

                // Create a map for quick reordering
                const sortMap = new Map(cards.map(c => [Number(c.card_id), Number(c.sort_order)]));

                // Optimistically update local card order
                column.cards = column.cards.map(card => {
                    const newOrder = sortMap.get(Number(card.id));
                    return newOrder !== undefined ? { ...card, sort_order: newOrder } : card;
                });

                // Sort visually
                column.cards.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));

                // Commit updated column to board
                board.columns = board.columns.map(col =>
                    Number(col.id) === Number(column_id) ? column : col
                );

                state.data = state.data.map(b =>
                    Number(b.id) === Number(board_id) ? board : b
                );
            })
            .addCase(sortCardOrder.fulfilled, (state, action) => {
                const { res, cards, column_id, board_id } = action.payload;
                //for active sprints cards
                if (column_id && res?.sprint_id) {
                    const foundBoard = state.scrumBoards.find(board => Number(board.id) === Number(board_id))
                    if (!foundBoard) return;

                    const foundSprint = foundBoard.sprints.find(sprint => Number(sprint.id) === Number(res.sprint_id));
                    if (!foundSprint) return;

                    if (foundSprint.is_active) {
                        const foundColumn = foundBoard.columns.find(column => Number(column.id) === Number(column_id));
                        if (!foundColumn) return;

                        foundColumn.cards = foundColumn.cards.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));
                    }

                    foundSprint.cards = foundSprint.cards.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));
                    return;
                };
                //for backlog sprints cards
                if (!column_id && res?.sprint_id) {
                    const foundBoard = state.scrumBoards.find(board => Number(board.id) === Number(board_id))
                    if (!foundBoard) return;

                    const foundSprint = foundBoard.sprints.find(sprint => Number(sprint.id) === Number(res.sprint_id));
                    if (!foundSprint) return;

                    foundSprint.cards = foundSprint.cards.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));
                    return;
                };

                // for backlog cards
                if (!column_id && !res?.sprint_id) {
                    const board = state.scrumBoards.find(
                        (b) => Number(b.id) === Number(board_id)
                    );
                    if (!board) return;

                    board.backlog_cards = board.backlog_cards.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));
                    return;
                };


                const board = state.data.find(
                    (b) => Number(b.id) === Number(board_id)
                );
                if (!board) return;

                const column = board.columns?.find(
                    (c) => Number(c.id) === Number(column_id)
                );
                if (!column) return;

                const sortMap = new Map(cards.map(c => [Number(c.card_id), Number(c.sort_order)]));

                column.cards = column.cards.map(card => {
                    const updatedOrder = sortMap.get(Number(card.id));
                    return updatedOrder !== undefined
                        ? { ...card, sort_order: updatedOrder }
                        : card;
                });

                column.cards = column.cards.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));

                board.columns = board.columns.map(col =>
                    Number(col.id) === Number(column_id) ? column : col
                );

                state.data = state.data.map(b =>
                    Number(b.id) === Number(board_id) ? board : b
                );
            })
            .addCase(sortCardOrder.rejected, (state, action) => {
                const rollback = state.lastCardSort;
                if (!rollback) return;

                const { board_id, column_id, prevCards } = rollback;

                // for backlog cards
                if (column_id === 0) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                    if (!board) return;

                    board.backlog_cards = prevCards;
                    return;
                }

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                const column = board.columns?.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                // Restore previous card order
                column.cards = prevCards;

                // Clean rollback data
                delete state.lastCardSort;

                // Commit back to state
                board.columns = board.columns.map(col =>
                    Number(col.id) === Number(column_id) ? column : col
                );

                state.data = state.data.map(b =>
                    Number(b.id) === Number(board_id) ? board : b
                );
            })
            .addCase(moveCard.pending, (state, action) => {
                const { card_id, column_id, board_id, prevColumnId, sprint_id } = action.meta.arg;

                //for backlog and sprint cards
                if (column_id === 0 || sprint_id) return;

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                // find source column
                const sourceColumn = board.columns.find(c =>
                    c.cards.some(card => Number(card.id) === Number(card_id))
                );
                if (!sourceColumn) return;

                // save original position for rollback
                const originalColumnId = sourceColumn.id;
                const cardToMove = sourceColumn.cards.find(c => Number(c.id) === Number(card_id));
                if (!cardToMove) return;

                // remove from source
                sourceColumn.cards = sourceColumn.cards.filter(c => Number(c.id) !== Number(card_id));

                // find destination
                const destColumn = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!destColumn) return;

                // add temporarily to new column
                destColumn.cards = [...(destColumn.cards || []), { ...cardToMove, column_id }];

                // track rollback info
                state.lastMove = {
                    card: cardToMove,
                    from: originalColumnId,
                    to: column_id,
                    board_id,
                };
            })
            .addCase(moveCard.fulfilled, (state, action) => {
                const { res, card_id, column_id, board_id, sprint_id } = action.payload;

                //for sprint and column cards
                if (column_id && sprint_id) {
                    const foundBoard = state.scrumBoards.find(board => Number(board.id) === Number(board_id))
                    if (!foundBoard) return;

                    const sourceColumn = foundBoard.columns.find(column =>
                        column.cards.some(card => Number(card.id) === Number(card_id))
                    );
                    if (!sourceColumn) return;

                    const cardToMove = sourceColumn.cards.find(card => Number(card.id) === Number(card_id));
                    if (!cardToMove) return;

                    // find destination
                    const destColumn = foundBoard.columns.find(s => Number(s.id) === Number(column_id));
                    if (!destColumn) return;

                    // add temporarily to new column
                    destColumn.cards = [...(destColumn.cards || []), cardToMove];

                    // remove from source
                    sourceColumn.cards = sourceColumn.cards.filter(c => Number(c.id) !== Number(card_id));
                    return;
                }

                //for backlog to sprints cards
                if (column_id === 0 && sprint_id) {
                    const foundBoard = state.scrumBoards.find(board => Number(board.id) === Number(board_id))
                    if (!foundBoard) return;

                    // find card to move
                    const cardToMove = foundBoard.backlog_cards.find(column => Number(column.id) === Number(card_id));
                    if (!cardToMove) return;

                    // find destination
                    const destSprint = foundBoard.sprints.find(s => Number(s.id) === Number(sprint_id));
                    if (!destSprint) return;

                    if (destSprint.is_active) {
                        foundBoard.columns[0].cards = [...foundBoard.columns[0].cards, cardToMove];
                    }

                    // add temporarily to new column
                    destSprint.cards = [...(destSprint.cards || []), { ...cardToMove, sprint_id }];

                    // remove from source
                    foundBoard.backlog_cards = foundBoard.backlog_cards.filter(c => Number(c.id) !== Number(card_id));

                    return;
                }

                //for sprint to backlog cards
                if (column_id === 0 && sprint_id === 0) {
                    const foundBoard = state.scrumBoards.find(board => Number(board.id) === Number(board_id))
                    if (!foundBoard) return;

                    // find source column
                    const sourceColumn = foundBoard.sprints.find(col => col.cards.some(card => Number(card.id) === Number(card_id)));
                    if (!sourceColumn) return;

                    const cardToMove = sourceColumn.cards.find(c => Number(c.id) === Number(card_id));
                    if (!cardToMove) return;

                    // add temporarily to new column and reset sprint/column ids so UI shows Backlog
                    foundBoard.backlog_cards = [...(foundBoard.backlog_cards || []), { ...cardToMove, sprint_id: 0, column_id: 0 }];

                    // remove from source
                    sourceColumn.cards = sourceColumn.cards.filter(c => Number(c.id) !== Number(card_id));

                    return;
                };

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                let fullCardData = null;
                for (const col of board.columns) {
                    const foundCard = col.cards.find(c => Number(c.id) === Number(card_id));
                    if (foundCard) {
                        fullCardData = { ...foundCard };
                        break;
                    }
                }

                if (!fullCardData) {
                    console.warn(`Card ${card_id} not found in any column`);
                    return;
                }

                board.columns = board.columns.map(col => ({
                    ...col,
                    cards: col.cards.filter(card => Number(card.id) !== Number(card_id))
                }));

                const targetColumn = board.columns.find(col => Number(col.id) === Number(column_id));
                if (!targetColumn) return;

                const movedCard = {
                    ...fullCardData,
                    ...res,
                    id: Number(card_id),
                    column_id: Number(column_id),
                };

                targetColumn.cards = [...(targetColumn.cards || []), movedCard];

                targetColumn.cards.sort((a, b) => Number(a.sort_order) - Number(b.sort_order));

                board.columns = board.columns.map(col =>
                    Number(col.id) === Number(column_id) ? targetColumn : col
                );

                state.data = state.data.map(b =>
                    Number(b.id) === Number(board_id) ? board : b
                );
            })
            .addCase(moveCard.rejected, (state, action) => {
                const rollback = state.lastMove;
                if (!rollback) return;

                const { card, from, to, board_id } = rollback;

                // for backlog and sprint cards
                if (!to) return;

                if (card.sprint_id && to) return;

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                // remove from destination
                const destColumn = board.columns.find(c => Number(c.id) === Number(to));
                if (destColumn) {
                    destColumn.cards = destColumn.cards.filter(c => Number(c.id) !== Number(card.id));
                }

                // reinsert back to original column
                const sourceColumn = board.columns.find(c => Number(c.id) === Number(from));
                if (sourceColumn) {
                    sourceColumn.cards = [...sourceColumn.cards, card];
                }

                // cleanup rollback
                delete state.lastMove;
            })
            .addCase(deleteCard.fulfilled, (state, action) => {
                const { res, cardId, columnId, boardId, sprintId } = action.payload;

                // for backlog card
                if (!columnId && !sprintId) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(boardId));
                    if (!board) return;

                    board.backlog_cards = board.backlog_cards.filter(card => Number(card.id) !== Number(cardId));
                    return;
                }

                // for sprint and column card
                if (columnId && sprintId) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(boardId));
                    if (!board) return;

                    const sprint = board.sprints.find(c => Number(c.id) === Number(sprintId));
                    if (!sprint) return;

                    if (sprint.is_active) {
                        const column = board.columns.find(c => Number(c.id) === Number(sprintId));
                        if (!column) return;

                        column.cards = column.cards.filter(card => Number(card.id) !== Number(cardId));
                        return;
                    }

                    sprint.cards = sprint.cards.filter(card => Number(card.id) !== Number(cardId));
                    return;
                }

                // for backlog sprint card
                if (columnId === 0 && sprintId) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(boardId));
                    if (!board) return;

                    const column = board.sprints.find(c => Number(c.id) === Number(sprintId));
                    if (!column) return;

                    column.cards = column.cards.filter(card => card.id !== cardId);
                    return;
                }

                const board = state.data.find(b => Number(b.id) === Number(boardId));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(columnId));
                if (!column) return;

                column.cards = column.cards.filter(card => card.id !== cardId);
            })
            .addCase(archiveCard.fulfilled, (state, action) => {
                const { res, cardId, columnId, boardId, sprintId } = action.payload;

                // for backlog sprint card
                if (columnId && sprintId) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(boardId));
                    if (!board) return;

                    const sprint = board.sprints.find(c => Number(c.id) === Number(sprintId));
                    if (!sprint) return;

                    if (sprint.is_active) {
                        const column = board.columns.find(c => Number(c.id) === Number(columnId));
                        if (!column) return;

                        column.cards = column.cards.filter(card => Number(card.id) !== Number(cardId));
                        return;
                    }

                    sprint.cards = sprint.cards.filter(card => Number(card.id) !== Number(cardId));
                    return;
                }

                // for backlog sprint card
                if (columnId === 0 && sprintId) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(boardId));
                    if (!board) return;

                    const column = board.sprints.find(c => Number(c.id) === Number(sprintId));
                    if (!column) return;

                    column.cards = column.cards.filter(card => Number(card.id) !== Number(cardId));
                    return;
                }

                // for backlog card
                if (!columnId && !sprintId) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(boardId));
                    if (!board) return;

                    board.backlog_cards = board.backlog_cards.filter(card => Number(card.id) !== Number(cardId));
                    return;
                }

                const board = state.data.find(b => Number(b.id) === Number(boardId));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(columnId));
                if (!column) return;

                column.cards = column.cards.filter(card => card.id !== cardId);
            })
            .addCase(updateCard.fulfilled, (state, action) => {
                const { data, cardData } = action.payload;

                //for backlog cards
                if (!cardData.sprint_id && !cardData.column_id) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(cardData.board_id));
                    if (!board) return;

                    board.backlog_cards = board.backlog_cards.map(c => Number(c.task_id) === Number(data.task_id) ? { ...c, ...cardData, ...data, } : c);
                    return;
                }

                //for sprint cards
                if (cardData.sprint_id) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(cardData.board_id));
                    if (!board) return;

                    const foundSprint = board.sprints.find(c => Number(c.id) === Number(cardData.sprint_id));
                    if (!foundSprint) return;

                    if (foundSprint.is_active) {
                        const foundColumn = board.columns.find(c => Number(c.id) === Number(cardData.column_id));
                        if (!foundColumn) return;

                        foundColumn.cards = foundColumn.cards.map(c => Number(c.task_id) === Number(data.task_id) ? { ...c, ...cardData, ...data, } : c);
                    }

                    foundSprint.cards = foundSprint.cards.map(c => Number(c.task_id) === Number(data.task_id) ? { ...c, ...cardData, ...data } : c);
                    return;
                }

                const board = state.data.find(b => Number(b.id) === Number(cardData.board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(cardData.column_id));
                if (!column) return;

                column.cards = column.cards.map(c => {
                    if (Number(c.task_id) === Number(data.task_id)) {
                        return {
                            ...c, ...cardData, ...data
                        }
                    }
                    return c;
                });
            })
            // board management
            .addCase(addMemberToBoard.fulfilled, (state, action) => {
                const { res, board_id } = action.payload;

                const scrumBoard = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                if (scrumBoard) {
                    scrumBoard.board_assignee = [res, ...(scrumBoard.board_assignee ?? [])];
                    return;
                };

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                board.board_assignee = [res, ...(board.board_assignee ?? [])];
            })
            .addCase(removeMemberFromBoard.fulfilled, (state, action) => {
                const { res, board_id } = action.payload;

                const scrumBoard = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                if (scrumBoard) {
                    scrumBoard.board_assignee = scrumBoard.board_assignee.filter(item => Number(item.id) !== Number(res.user_id));
                    return;
                };

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                board.board_assignee = board.board_assignee.filter(item => item.id !== res.user_id);
            })
            // .addCase(getMemberListOfBoard.fulfilled, (state, action) => {
            //     const { res, board_id } = action.payload;

            //     const scrumBoard = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
            //     if (scrumBoard) {
            //         const mergedMembers = [
            //             ...(scrumBoard.board_assignee ?? []),
            //             ...res
            //         ]

            //         const uniqueMembers = Object.values(
            //             mergedMembers.reduce((acc, member) => {
            //                 acc[member.id] = { ...acc[member.id], ...member };
            //                 return acc;
            //             }, {})
            //         );

            //         scrumBoard.board_assignee = uniqueMembers;
            //         return;
            //     };

            //     const board = state.data.find(b => Number(b.id) === Number(board_id));
            //     if (!board) return;

            //     const mergedMembers = [
            //         ...(board.board_assignee ?? []),
            //         ...res
            //     ];

            //     const uniqueMembers = Object.values(
            //         mergedMembers.reduce((acc, member) => {
            //             acc[member.id] = { ...acc[member.id], ...member };
            //             return acc;
            //         }, {})
            //     );

            //     board.board_assignee = uniqueMembers;
            // })
            // card management
            .addCase(addMemberToCard.fulfilled, (state, action) => {
                const { res, board_id, column_id, card_id, sprint_id, board_type } = action.payload;

                if (board_type === 'scrum') {
                    // for backlog card
                    if (!sprint_id && !column_id) {
                        const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                        if (!board) return;

                        const card = board.backlog_cards.find(c => Number(c.id) === Number(card_id));
                        if (!card) return;

                        card.assignees = [...(card?.assignees ?? []), res];
                        return;
                    };

                    // for sprint card
                    if (sprint_id) {
                        const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                        if (!board) return;

                        const sprint = board.sprints.find(s => Number(s.id) === Number(sprint_id));
                        if (!sprint) return;

                        if (sprint.is_active) {
                            const column = board.columns.find(c => Number(c.id) === Number(column_id));
                            if (!column) return;

                            const card = column.cards.find(c => Number(c.id) === Number(card_id));
                            if (!card) return;

                            card.assignees = [...(card?.assignees ?? []), res];
                            return;
                        }

                        const card = sprint.cards.find(c => Number(c.id) === Number(card_id));
                        if (!card) return;

                        card.assignees = [...(card?.assignees ?? []), res];
                        return;
                    };
                    return;
                }

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.id) === Number(card_id));
                if (!card) return;

                card.assignees = [...(card?.assignees ?? []), res];
            })
            .addCase(removeMemberFromCard.fulfilled, (state, action) => {
                const { res, board_id, column_id, card_id, sprint_id } = action.payload;

                // for backlog card
                if (!sprint_id && !column_id) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                    if (!board) return;

                    const card = board.backlog_cards.find(c => Number(c.id) === Number(card_id));
                    if (!card) return;

                    card.assignees = card.assignees.filter(assignee => assignee.id !== res.user_id);
                    return;
                };

                // for sprint card
                if (sprint_id) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                    if (!board) return;

                    const sprint = board.sprints.find(s => Number(s.id) === Number(sprint_id));
                    if (!sprint) return;

                    if (sprint.is_active) {
                        const column = board.columns.find(c => Number(c.id) === Number(column_id));
                        if (!column) return;

                        const card = column.cards.find(c => Number(c.id) === Number(card_id));
                        if (!card) return;

                        card.assignees = card.assignees.filter(assignee => assignee.id !== res.user_id);

                        return;
                    }

                    const card = sprint.cards.find(c => Number(c.id) === Number(card_id));
                    if (!card) return;

                    card.assignees = card.assignees.filter(assignee => assignee.id !== res.user_id);
                    return;
                };

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.id) === Number(card_id));
                if (!card) return;

                card.assignees = card.assignees.filter(assignee => assignee.id !== res.user_id);
            })
            // task management
            .addCase(addTaskComment.fulfilled, (state, action) => {
                const { res, board_id, column_id } = action.payload;

                const scrumBoard = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                if (scrumBoard) {
                    // for backlog card
                    if (!res.sprint_id && !res.column_id) {
                        const card = scrumBoard.backlog_cards.find(c => Number(c.task_id) === Number(res.task_id));
                        if (!card) return;

                        card.comments = [...card.comments, {
                            author: res?.author,
                            avatar: res?.avatar,
                            content: res?.content,
                            id: res?.id,
                            date_time: res?.date,
                        }];
                        return;
                    }

                    // for sprint card
                    if (res.sprint_id) {
                        const sprint = scrumBoard.sprints.find(s => Number(s.id) === Number(res.sprint_id));
                        if (!sprint) return;

                        if (sprint.is_active) {
                            const column = scrumBoard.columns.find(c => Number(c.id) === Number(res.column_id));
                            if (!column) return;

                            const card = column.cards.find(c => Number(c.task_id) === Number(res.task_id));
                            if (!card) return;

                            card.comments = [...card.comments, {
                                author: res?.author,
                                avatar: res?.avatar,
                                content: res?.content,
                                id: res?.id,
                                date_time: res?.date,
                            }]
                        }

                        const card = sprint.cards.find(c => Number(c.task_id) === Number(res.task_id));
                        if (!card) return;

                        card.comments = [...card.comments, {
                            author: res?.author,
                            avatar: res?.avatar,
                            content: res?.content,
                            id: res?.id,
                            date_time: res?.date,
                        }]
                        return;
                    }
                    return
                }

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.task_id) === Number(res.task_id));
                if (!card) return;

                card.comments = [...card.comments, {
                    author: res?.author,
                    avatar: res?.avatar,
                    content: res?.content,
                    id: res?.id,
                    date_time: res?.date,
                }];
            })
            .addCase(updateTaskComment.fulfilled, (state, action) => {
                const { comment_id, comment, task_id, board_id, column_id, sprint_id } = action.payload;

                // for backlog card
                if (!sprint_id && !column_id) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                    if (!board) return;

                    const card = board.backlog_cards.find(c => Number(c.task_id) === Number(task_id));
                    if (!card) return;

                    card.comments = card.comments.map(item => {
                        if (Number(item.id) === Number(comment_id)) {
                            return {
                                ...item,
                                content: comment,
                            }
                        }
                        return item;
                    })
                    return;
                };

                // for sprint card
                if (sprint_id) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                    if (!board) return;

                    const sprint = board.sprints.find(s => Number(s.id) === Number(sprint_id));
                    if (!sprint) return;

                    if (sprint.is_active) {
                        const column = board.columns.find(c => Number(c.id) === Number(column_id));
                        if (!column) return;

                        const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                        if (!card) return;

                        card.comments = card.comments.map(item => {
                            if (Number(item.id) === Number(comment_id)) {
                                return {
                                    ...item,
                                    content: comment,
                                }
                            }
                            return item;
                        })
                        return;
                    }

                    const card = sprint.cards.find(c => Number(c.task_id) === Number(task_id));
                    if (!card) return;

                    card.comments = card.comments.map(item => {
                        if (Number(item.id) === Number(comment_id)) {
                            return {
                                ...item,
                                content: comment,
                            }
                        }
                        return item;
                    })
                    return;
                };

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                if (!card) return;

                card.comments = card.comments.map(item => {
                    if (Number(item.id) === Number(comment_id)) {
                        return {
                            ...item,
                            content: comment,
                        }
                    }
                    return item;
                })
            })
            .addCase(deleteTaskComment.fulfilled, (state, action) => {
                const { comment_id, task_id, board_id, column_id, sprint_id } = action.payload;

                // for backlog card
                if (!sprint_id && !column_id) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                    if (!board) return;

                    const card = board.backlog_cards.find(c => Number(c.task_id) === Number(task_id));
                    if (!card) return;

                    card.comments = card.comments.filter(item => (Number(item.id) !== Number(comment_id)))
                    return;
                };

                // for sprint card
                if (sprint_id) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                    if (!board) return;

                    const sprint = board.sprints.find(s => Number(s.id) === Number(sprint_id));
                    if (!sprint) return;

                    if (sprint.is_active) {
                        const column = board.columns.find(c => Number(c.id) === Number(column_id));
                        if (!column) return;

                        const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                        if (!card) return;

                        card.comments = card.comments.filter(item => (Number(item.id) !== Number(comment_id)))
                        return;
                    }

                    const card = sprint.cards.find(c => Number(c.task_id) === Number(task_id));
                    if (!card) return;

                    card.comments = card.comments.filter(item => (Number(item.id) !== Number(comment_id)))
                    return;
                };

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                if (!card) return;

                card.comments = card.comments.filter(item => (Number(item.id) !== Number(comment_id)))
            })
            // .addCase(addCheckListInCard.fulfilled, (state, action) => {
            //     const { res, board_id, column_id, task_id } = action.payload;

            //     const board = state.data.find(b => Number(b.id) === Number(board_id));
            //     if (!board) return;

            //     const column = board.columns.find(c => Number(c.id) === Number(column_id));
            //     if (!column) return;

            //     const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
            //     if (!card) return;
            //     card.checklist = [...card.checklist, res];
            // })
            // .addCase(deleteCheckListInCard.fulfilled, (state, action) => {
            //     const { res, board_id, column_id, task_id, checklist_id } = action.payload;

            //     const board = state.data.find(b => Number(b.id) === Number(board_id));
            //     if (!board) return;

            //     const column = board.columns.find(c => Number(c.id) === Number(column_id));
            //     if (!column) return;

            //     const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
            //     if (!card) return;

            //     card.checklist = card.checklist.filter(checkList => Number(checkList?.id) !== Number(checklist_id));
            // })
            // .addCase(toggleCheckListItem.fulfilled, (state, action) => {
            //     const { res, board_id, column_id, task_id, checklist_id, is_checked } = action.payload;

            //     const board = state.data.find(b => Number(b.id) === Number(board_id));
            //     if (!board) return;

            //     const column = board.columns.find(c => Number(c.id) === Number(column_id));
            //     if (!column) return;

            //     const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
            //     if (!card) return;

            //     const checklistItem = card.checklist.find(item => Number(item.id) === Number(checklist_id));
            //     if (checklistItem) {
            //         checklistItem.is_checked = is_checked;
            //     }

            // })
            .addCase(setTaskPriority.fulfilled, (state, action) => {
                const { board_id, column_id, task_id, priority, sprint_id } = action.payload;

                //for backlog cards
                if (!column_id && !sprint_id) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                    if (!board) return;

                    const card = board.backlog_cards.find(c => Number(c.task_id) === Number(task_id));
                    if (!card) return;

                    card.priority = typeof priority === 'object'
                        ? { ...priority }
                        : priority != null
                            ? { id: priority, name: String(priority), slug: String(priority) }
                            : null;
                    return;
                }

                //for sprint cards
                if (sprint_id) {
                    const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                    if (!board) return;

                    const sprint = board.sprints.find(c => Number(c.id) === Number(sprint_id));
                    if (!sprint) return;

                    if (sprint.is_active) {
                        const column = board.columns.find(c => Number(c.id) === Number(column_id));
                        if (!column) return;

                        const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                        if (!card) return;

                        card.priority = typeof priority === 'object'
                            ? { ...priority }
                            : priority != null
                                ? { id: priority, name: String(priority), slug: String(priority) }
                                : null;
                        return;
                    }

                    const card = sprint.cards.find(c => Number(c.task_id) === Number(task_id));
                    if (!card) return;

                    card.priority = typeof priority === 'object'
                        ? { ...priority }
                        : priority != null
                            ? { id: priority, name: String(priority), slug: String(priority) }
                            : null;
                    return;
                }

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                if (!card) return;

                card.priority = typeof priority === 'object'
                    ? { ...priority }
                    : priority != null
                        ? { id: priority, name: String(priority), slug: String(priority) }
                        : null;
            })
            .addCase(deleteLabel.fulfilled, (state, action) => { //todo: refactor this function logic after implementing labels for sprints, backlog and columns
                const { res, board_id, label_id } = action.payload;

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                board.labels = board.labels.filter(label => Number(label.id) !== Number(label_id));
            })
            .addCase(createLabel.fulfilled, (state, action) => { //todo: refactor this function logic after implementing labels for sprints, backlog and columns
                const { res, board_id, column_id, task_id } = action.payload;

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                board.labels = [...board.labels, res];

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                if (!card) return;

                card.labels = [...card.labels, res];
            })
            .addCase(updateTaskLabels.pending, (state, action) => { //todo: refactor this function logic after implementing labels for sprints, backlog and columns
                const { board_id, column_id, task_id, payloadData: { gemboards_label } } = action.meta.arg;

                const board = state.data.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                const column = board.columns.find(c => Number(c.id) === Number(column_id));
                if (!column) return;

                const card = column.cards.find(c => Number(c.task_id) === Number(task_id));
                if (!card) return;

                const newLabels = board.labels.filter(label => gemboards_label.includes(label.id));

                card.labels = newLabels;
            })
            .addCase(updateTaskLabels.fulfilled, (state, action) => { //todo: refactor this function logic after implementing labels for sprints, backlog and columns
                const { res, board_id, column_id, task_id } = action.payload;

                const board = state.data.find(b => Number(b.id) === Number(board_id));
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

            // manage backlog sprints
            .addCase(createSprint.fulfilled, (state, action) => {
                const { res, board_id } = action.payload;

                const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                board.sprints = [...board.sprints, res];
            })
            .addCase(startSprint.fulfilled, (state, action) => {
                const { sprint_id, board_id } = action.payload;

                const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                const sprint = board.sprints.find(s => Number(s.id) === Number(sprint_id));
                if (!sprint) return;

                board.columns[0].cards = [...board.columns[0].cards, ...sprint.cards];
                sprint.is_active = true;
            })
            .addCase(completeSprint.fulfilled, (state, action) => {
                const { sprint_id, board_id, current_sprint_id, move_cards } = action.payload;

                const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                if (move_cards === 'backlog') {
                    const currentSprint = board.sprints.find(s => Number(s.id) === Number(current_sprint_id));
                    if (!currentSprint) return;

                    board.backlog_cards = [...(board.backlog_cards || []), ...currentSprint.cards];

                    board.sprints = board.sprints.filter(s => Number(s.id) !== Number(current_sprint_id));
                    return;
                }

                if (move_cards === 'existence_sprint') {
                    const currentSprint = board.sprints.find(s => Number(s.id) === Number(current_sprint_id));
                    if (!currentSprint) return;

                    const destinationSprint = board.sprints.find(s => Number(s.id) === Number(sprint_id));
                    if (!destinationSprint) return;

                    destinationSprint.cards = [...(destinationSprint.cards || []), ...currentSprint.cards];

                    board.sprints = board.sprints.filter(s => Number(s.id) !== Number(current_sprint_id));
                    return;
                }

            })
            .addCase(updateSprint.fulfilled, (state, action) => {
                const { sprint_id, board_id, res } = action.payload;

                const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                const sprint = board.sprints.find(s => Number(s.id) === Number(sprint_id));
                if (!sprint) return;

                sprint.title = res.title;
                sprint.goal = res.goal;
                sprint.start_date = res.start_date;
                sprint.end_date = res.end_date;
            })
            .addCase(deleteSprint.fulfilled, (state, action) => {
                const { sprint_id, board_id } = action.payload;

                const board = state.scrumBoards.find(b => Number(b.id) === Number(board_id));
                if (!board) return;

                board.sprints = board.sprints.filter(s => Number(s.id) !== Number(sprint_id));
            })
    },
})
export const { openBoardDrawer, updateCardAttachment } = boardSlice.actions;
export default boardSlice.reducer;
