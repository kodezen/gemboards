import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { handleSliceError, makeRequest } from "@ZBUtils/helper";
import { __ } from "@wordpress/i18n";
import { createFolder, deleteFolder, getFolder, getFolders } from "./folderActions";

export const createProject = createAsyncThunk('zenBoards/createProject', async (formData, thunkAPI) => {
    return await makeRequest('create_project', formData)
        .then((res) => res)
        .catch((error) => handleSliceError(thunkAPI, error));
});

export const getProjects = createAsyncThunk('zenBoards/getProjects', async (_, thunkAPI) => {
    return await makeRequest('get_projects')
        .then((res) => res)
        .catch((error) => handleSliceError(thunkAPI, error));
});

export const getProject = createAsyncThunk('zenBoards/getProject', async (id, thunkAPI) => {
    return await makeRequest('get_project', {id})
        .then((res) => res)
        .catch((error) => handleSliceError(thunkAPI, error));
});

export const getProjectMembers = createAsyncThunk('zenBoards/getProjectMembers', async (project_id, thunkAPI) => {
    try {
        const response = await makeRequest('get_project_members', { project_id })
        return {
            members: response.roles,
            project_id
        }
    } catch (error) {
        handleSliceError(thunkAPI, error)
    }
});
export const addProjectMember = createAsyncThunk('zenBoards/addProjectMember', async (payloadData, thunkAPI) => {
    try {
        const { addedUserData, ...payload } = payloadData;
        const response = await makeRequest('add_project_member', { ...payload });
        return {
            member: addedUserData,
            project_id: payload.id
        }
    } catch (error) {
        handleSliceError(thunkAPI, error)
    }
});

export const deleteProject = createAsyncThunk('zenBoards/deleteProject', async (id, thunkAPI) => {
    try {
        const state = thunkAPI.getState();
        const foldersDelete = state.projects.folders.filter(folder => Number(folder?.id) === Number(id));
        const boardsDelete = state.boards.data.filter(board => Number(board?.id) === Number(id));

        for (const board of boardsDelete) {
            await makeRequest('delete_board', { id: board.id });
        }

        for (const folder of foldersDelete) {
            await makeRequest('delete_folder', { id: folder.id });
        }

        const res = await makeRequest('delete_project', { id });

        return id;
    } catch (error) {
        return handleSliceError(thunkAPI, error);
    }
});

const tasksSlice = createSlice({
    name: 'projects',
    initialState: {
        data: [],
        folders: [],
        projectMembers: {}
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            // project
            .addCase(createProject.fulfilled, (state, action) => {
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
            .addCase(getProjects.fulfilled, (state, action) => {
                state.data = action.payload;
            })
            .addCase(getProject.fulfilled, (state, action) => {
                if(state.data.find(item => Number(item.id) === Number(action.payload.id))) {
                    state.data = [...state.data.map(item => Number(item.id) === Number(action.payload.id) ? {...item, ...action.payload} : item)];
                } else {
                    state.data = [...state.data, action.payload];
                }
            })
            .addCase(deleteProject.fulfilled, (state, action) => {
                const deletedProjectId = action.payload;
                state.data = state.data.filter(item => Number(item?.id) !== Number(deletedProjectId));
                state.folders = state.folders.filter(folder => Number(folder?.project_id) !== Number(deletedProjectId));
            })
            .addCase(getProjectMembers.fulfilled, (state, action) => {
                const {project_id, members} = action.payload;
                state.projectMembers[project_id] = members;
            })
            .addCase(addProjectMember.fulfilled, (state, action) => {
                const {project_id, member} = action.payload;
                state.projectMembers[project_id] = [...state.projectMembers[project_id], {
                    user_id: member?.id,
                    role: member?.role,
                    user: {
                        username: member?.name,
                        first_name: "",
                        last_name: "",
                        email: member?.email,
                        avatar: member?.avatar,
                    },
                }];
            })
            // Folder
            .addCase(createFolder.fulfilled, (state, action) => {
                const foundData = state.folders.find(item => Number(item.id) === Number(action.payload.id));
                if (!foundData) {
                    state.folders = [...state.folders, action.payload];
                    return;
                }

                state.folders = state.folders.map(item => {
                    if (Number(item.id) === Number(action.payload.id)) {
                        return action.payload;
                    }
                    return item;
                });
            })
            .addCase(getFolders.fulfilled, (state, action) => {
                state.folders = action.payload;
            })
            .addCase(getFolder.fulfilled, (state, action) => {
                if(state.folders.find(item => Number(item.id) === Number(action.payload[0].id))) {
                    state.folders = [...state.folders.map(item => Number(item.id) === Number(action.payload[0].id) ? {...item, ...action.payload[0]} : item)];
                } else {
                    state.folders = [...state.folders, action.payload[0]];
                }
            })
            .addCase(deleteFolder.fulfilled, (state, action) => {
                state.folders = state.folders.filter(item => Number(item.id) !== Number(action.payload));
            })
    }
});

export default tasksSlice.reducer;
