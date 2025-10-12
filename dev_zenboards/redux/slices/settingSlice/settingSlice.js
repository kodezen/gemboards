import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { makeRequest } from "@ZUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "@ZRedux/slices/notificationSlice/notificationSlice";

export const getSettings = createAsyncThunk('zen/getSettings', (thunkAPI) => {
  try {
    return makeRequest('get_settings')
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

export const updateSettings = createAsyncThunk('zen/updateSettings', async (formData,thunkAPI) => {
  try {
    await makeRequest('get_settings', {...formData})
    return formData;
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

export const getProfileSettings = createAsyncThunk('zen/getProfileSettings', (thunkAPI) => {
  try {
    return makeRequest('get_profile_settings')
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

export const updateProfileSettings = createAsyncThunk('zen/updateProfileSettings', (formData, thunkAPI) => {
  try {
    return makeRequest('update_profile_settings', formData)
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


const settingSlice = createSlice({
    name: 'settings',
    initialState: {
        data: {},
        profileSettings : {},
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            .addCase(getSettings.fulfilled, (state, action) => {
                state.data = action.payload;
            })
            .addCase(updateSettings.fulfilled, (state, action) => {
                state.data = action.payload;
            })
            .addCase(getProfileSettings.fulfilled, (state, action) => {
                state.profileSettings = action.payload;
            })
            .addCase(updateProfileSettings.fulfilled, (state, action) => {
                 state.profileSettings = action.payload;
            })
    }
});

export default settingSlice.reducer;