import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, makeRequest, namespace, rest_url } from "@ZUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@ZRedux/slices/notificationSlice/notificationSlice";

export const getUser = createAsyncThunk('contentManager/getUser', (emailData, thunkAPI) => {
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


const userSlice = createSlice({
    name: 'settings',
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
            })
    }
});

export default userSlice.reducer;