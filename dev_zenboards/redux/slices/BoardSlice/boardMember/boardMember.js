import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, makeRequest, namespace, rest_url } from "@ZUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@ZRedux/slices/notificationSlice/notificationSlice";

export const addMemberToBoard = createAsyncThunk('contentManager/addMemberToBoard', async (memberData, thunkAPI) => {
    try {
        return makeRequest('add_member', memberData)
            .then((res) => {
                if (res?.success) {
                    thunkAPI.dispatch(
                        showNotification({
                            message: __('Member added to board successfully', 'zenboards'),
                            isShow: true,
                            type: 'success',
                        })
                    );
                }
                return {res, board_id: memberData.board_id};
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

export const getMemberListOfBoard = createAsyncThunk('contentManager/getMemberListOfBoard', async (board_id, thunkAPI) => {
    try {
        return makeRequest('get_board_members', {board_id})
            .then((res) => {
                return {res, board_id};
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
