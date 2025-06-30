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
                            message: __('Board updated successfully', 'zenboards'),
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
