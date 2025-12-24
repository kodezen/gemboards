import { __ } from "@wordpress/i18n";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { makeRequest } from "@ZBUtils/helper";
import { showNotification } from "@ZBRedux/slices/notificationSlice/notificationSlice";

export const addCheckListInCard = createAsyncThunk('zenBoards/addCheckListItem', (checklistData, thunkAPI) => {
    try {
        return makeRequestPro('add_checklist_item', { task_id: checklistData.task_id, label: checklistData.label })
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Checklist added successfully', 'gemboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return {
                    res: res,
                    board_id: checklistData.board_id,
                    column_id: checklistData.column_id,
                    task_id: checklistData.task_id,
                    sprint_id: checklistData.sprint_id
                };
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
export const deleteCheckListInCard = createAsyncThunk('zenBoards/deleteCheckListItem', (checklistData, thunkAPI) => {
    try {
        return makeRequest('delete_checklist_item', { id: checklistData?.checklist_id })
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Checklist deleted successfully', 'gemboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return {
                    res: res,
                    board_id: checklistData?.board_id,
                    column_id: checklistData?.column_id,
                    task_id: checklistData?.task_id,
                    checklist_id: checklistData?.checklist_id,
                    sprint_id: checklistData?.sprint_id
                };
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
export const toggleCheckListItem = createAsyncThunk('zenBoards/toggleCheckItem', (toggleData, thunkAPI) => {
    try {
        return makeRequest('toggle_checklist_item',
            {
                id: toggleData?.checklist_id,
                is_checked: toggleData?.is_checked
            })
            .then((res) => {
                thunkAPI.dispatch(
                    showNotification({
                        message: __('Checked successfully', 'gemboards'),
                        isShow: true,
                        type: 'success',
                    })
                );
                return {
                    res: res,
                    board_id: toggleData?.board_id,
                    column_id: toggleData?.column_id,
                    task_id: toggleData?.task_id,
                    checklist_id: toggleData?.checklist_id,
                    is_checked : toggleData?.is_checked,
                    sprint_id: toggleData?.sprint_id
                };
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