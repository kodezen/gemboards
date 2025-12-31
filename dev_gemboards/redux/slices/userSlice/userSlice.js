import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, makeRequest, namespace, rest_url } from "@GemBoardsUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@GemBoardsRedux/slices/notificationSlice/notificationSlice";

export const getUser = createAsyncThunk('zenBoard/getUser', (emailData, thunkAPI) => {
  try {
    return makeRequest('get_user', emailData)
      .then((res) => {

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

export const promoteToAdmin = createAsyncThunk('zenBoard/promoteToAdmin', (user_id, thunkAPI) => {
  try {
    return makeRequest('promote_to_admin', user_id)
      .then((res) => {
        thunkAPI.dispatch(
            showNotification({
                message: res?.data?.message || __("User Promoted as Admin", "gemboards"),
                isShow: true,
                type: 'success',
            })
        );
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

export const updateUserRole = createAsyncThunk(
  'gemboards/updateUserRole',
  async ({ userId, permissions }, thunkAPI) => {
    try {
      const response = await API.put(
        `${namespace}users/${userId}/update-role`,
        { permissions }
      );
      return response.data;
    } catch (error) {
      thunkAPI.dispatch(
        showNotification({
          message: error?.message || 'Failed to update user role',
          isShow: true,
          type: 'error',
        })
      );
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);


const userSlice = createSlice({
  name: 'users',
  initialState: {
    data: [],
  },
  reducers: {

  },
  extraReducers: (builder) => {
    builder
      // manage all users
      .addCase(getUser.fulfilled, (state, action) => {
        state.data = [action.payload];
        state.mentionFormatData = state.all.map(item => {
          return {
            key: item.first_name + " " + item.last_name,
            value: item.username,
            id: parseInt(item.id),
            avatar: item.avatar_url ? site_url + item.avatar_url : plugin_root_url + "/assets/images/avatar_placeholder.png"
          }
        })
      })
  }
});

export default userSlice.reducer;