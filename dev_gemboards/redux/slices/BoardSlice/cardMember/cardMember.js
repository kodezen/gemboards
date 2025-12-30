import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, makeRequest, namespace, rest_url } from "@GemBoardsUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@GemBoardsRedux/slices/notificationSlice/notificationSlice";

export const addMemberToCard = createAsyncThunk('zenBoards/addMemberToCard', async (memberData, thunkAPI) => {
    try {
        return makeRequest('assign_card_users', memberData)
            .then((res) => {
                if (res?.success) {
                    thunkAPI.dispatch(
                        showNotification({
                            message: __('Member added to card successfully', 'gemboards'),
                            isShow: true,
                            type: 'success',
                        })
                    );
                }
                return { res, board_id: memberData.board_id, column_id: memberData.column_id, card_id: memberData.card_id, sprint_id: memberData.sprint_id };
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

export const removeMemberFromCard = createAsyncThunk('zenBoards/removeMemberFromCard', async (payloadData, thunkAPI) => {
    try {
        const { board_type, ...memberData } = payloadData;
        return makeRequest('remove_card_users', memberData)
            .then((res) => {
                // thunkAPI.dispatch(
                //     showNotification({
                //         message: __('Member removed from card successfully', 'gemboards'),
                //         isShow: true,
                //         type: 'success',
                //     })
                // );
                return { res, board_id: payloadData.board_id, column_id: payloadData.column_id, card_id: payloadData.card_id, sprint_id: payloadData.sprint_id, board_type };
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
