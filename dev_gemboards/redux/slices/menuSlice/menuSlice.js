import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { __ } from "@wordpress/i18n";
import { API, handleSliceError, namespace } from "@GemBoardsUtils/helper";

export const fetchMenus = createAsyncThunk('gemboards/fetchMenus', async (thunkAPI) => {
    try {
        const response = await API.get(`${namespace}workspace-menu`);
        return response.data;
    } catch (error) {
        return handleSliceError(thunkAPI, error)
    }
});

export const fetchMenusLoading = createAsyncThunk('gemboards/fetchMenusLoading', async (thunkAPI) => {
    try {
        const response = await API.get(`${namespace}workspace-menu`);
        return response.data;
    } catch (error) {
        return handleSliceError(thunkAPI, error)
    }
});

const menuSlice = createSlice({
    name: 'menu',
    initialState: {
        data: [],
        menuLoading: false,
    },
    reducers: {
        updateMenuBoard: (state, action) => {
            const { payload } = action;
            const project = state.data.find(item => Number(item?.id) === Number(payload?.project_id))
            if(project && Number(payload?.folder_id) === 0) {
                project.boards = project.boards.map(item => {
                    if(Number(item?.id) === Number(payload?.id)) {
                        return {
                            ...item,
                            id: payload.id,
                            name: payload.board_title,
                            type: payload.board_type,
                            color: payload.board_icon_color,
                        }
                    }
                    return item;
                });
            } else if(project && Number(payload?.folder_id) !== 0) {
                const folder = project.folders.find(item => Number(item?.id) === Number(payload?.folder_id))
                if(folder) {
                    folder.boards = folder.boards.map(item => {
                        if(Number(item?.id) === Number(payload?.id)) {
                            return {
                                ...item,
                                id: payload.id,
                                name: payload.board_title,
                                type: payload.board_type,
                                color: payload.board_icon_color,
                            }
                        }
                        return item;
                    });
                }
            }
        },
        updateMenuFolder: (state, action) => {
            const { payload } = action;
            const project = state.data.find(item => Number(item?.id) === Number(payload?.project_id))
            project.folders = project.folders.map(item => {
                if(Number(item?.id) === Number(payload?.id)) {
                    return {
                        ...item,
                        name: payload.folder_title,
                    }
                }
                return item;
            });
        },
        updateMenuProject: (state, action) => {
            const { payload } = action;
            state.data = state.data.map(item => {
                if(Number(item?.id) === Number(payload?.id)) {
                    return {
                        ...item,
                        id: payload.id,
                        name: payload.title,
                        slug: payload.slug,
                        color: payload.color,
                    }
                }
                return item;
            });
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMenus.fulfilled, (state, action) => {
                state.data = action.payload;
            })
            .addCase(fetchMenusLoading.pending, (state) => {
                state.menuLoading = true;
            })
            .addCase(fetchMenusLoading.fulfilled, (state, action) => {
                state.menuLoading = false;
                state.data = action.payload;
            })
            .addCase(fetchMenusLoading.rejected, (state) => {
                state.menuLoading = false;
            })
    },
})


export const { updateMenuProject, updateMenuBoard, updateMenuFolder } = menuSlice.actions
export default menuSlice.reducer;