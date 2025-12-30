import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, makeRequest, namespace, rest_url } from "@GemBoardsUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@GemBoardsRedux/slices/notificationSlice/notificationSlice";

export const addMemberToBoard = createAsyncThunk('zenBoards/addMemberToBoard', (memberData, thunkAPI) => {
    try {
        return makeRequest('add_member', memberData)
            .then((res) => {
                if (res?.success) {
                    thunkAPI.dispatch(
                        showNotification({
                            message: __('Member added to board successfully', 'gemboards'),
                            isShow: true,
                            type: 'success',
                        })
                    );
                }
                return { res, board_id: memberData.board_id };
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
});

export const removeMemberFromBoard = createAsyncThunk('zenBoards/removeMemberFromBoard', async (memberData, thunkAPI) => {
    try {
        return makeRequest('remove_member', memberData)
            .then((res) => {
                if (res?.status === 200) {
                    thunkAPI.dispatch(
                        showNotification({
                            message: __('Member removed to board successfully', 'gemboards'),
                            isShow: true,
                            type: 'success',
                        })
                    );
                }
                return { res, board_id: memberData.board_id };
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
});

export const getMemberListOfBoard = createAsyncThunk('zenBoards/getMemberListOfBoard', async (board_id, thunkAPI) => {
    try {
        return makeRequest('get_board_members', { board_id })
            .then((res) => {
                return { res, board_id };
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
});
