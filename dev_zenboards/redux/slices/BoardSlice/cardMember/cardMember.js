import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, makeRequest, namespace, rest_url } from "@ZUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@ZRedux/slices/notificationSlice/notificationSlice";

export const addMemberToCard = createAsyncThunk('zenBoards/addMemberToCard', async (memberData, thunkAPI) => {
    try {
        return makeRequest('assign_card_users', memberData)
            .then((res) => {
                if (res?.success) {
                    thunkAPI.dispatch(
                        showNotification({
                            message: __('Member added to card successfully', 'zenboards'),
                            isShow: true,
                            type: 'success',
                        })
                    );
                }
                return {res, board_id: memberData.board_id, column_id: memberData.column_id, card_id: memberData.card_id};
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

export const removeMemberFromCard = createAsyncThunk('zenBoards/removeMemberFromCard', async (memberData, thunkAPI) => {
    try {
        return makeRequest('remove_card_users', memberData)
            .then((res) => {
                if (res?.success) {
                    thunkAPI.dispatch(
                        showNotification({
                            message: __('Member added to card successfully', 'zenboards'),
                            isShow: true,
                            type: 'success',
                        })
                    );
                }
                return {res, board_id: memberData.board_id, column_id: memberData.column_id, card_id: memberData.card_id};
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
