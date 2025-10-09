import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, handleSliceError, makeRequest, namespace, rest_url } from "@ZUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@ZRedux/slices/notificationSlice/notificationSlice";

export const getProfileSettings = createAsyncThunk('zen/getProfileSettings', (thunkAPI) => {
  try {
    return makeRequest('get_profile_settings')
      .then((res) => {
        console.log(res);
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


const settingSlice = createSlice({
    name: 'settings',
    initialState: {
        data: [],
        profileSettings : {},
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            .addCase(getProfileSettings.fulfilled, (state, action) => {
                state.profileSettings = [action.payload];
            })
    }
});

export default settingSlice.reducer;