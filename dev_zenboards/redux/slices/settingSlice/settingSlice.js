import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, makeRequest, namespace } from "@ZBUtils/helper";
import { __ } from "@wordpress/i18n";
import { showNotification } from "../notificationSlice/notificationSlice";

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

export const updateSettings = createAsyncThunk('zen/updateSettings', async (formData, thunkAPI) => {
  try {
    await makeRequest('update_settings', {...formData})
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

export const getAllUsers = createAsyncThunk(
  "zen/getAllUsers",
  async ({ page = 1, perPage = 10, search="" } = {}, thunkAPI) => {
    
    let params = {}
    if(page) params = {...params, page}
    if(perPage) params = {...params, perPage}
    if(search) params = {...params, search}

    try {
      const res = await API.get(`${namespace}users`, {
        ...params,
      });
      return res.data;
    } catch (error) {
      thunkAPI.dispatch(
        showNotification({
          message: error?.response?.data?.message ?? error.message,
          isShow: true,
          type: "error",
        })
      );
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ?? error.message
      );
    }
  }
);

export const getSingleUser = createAsyncThunk(
  "zen/getSingleUser",
  async (userId, thunkAPI) => {
    try {
      const res = await API.get(`${namespace}users/${userId}`);
      return res.data;
    } catch (error) {
      thunkAPI.dispatch(
        showNotification({
          message: error?.response?.data?.message ?? error.message,
          isShow: true,
          type: "error",
        })
      );
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ?? error.message
      );
    }
  }
);

export const updateUserRoles = createAsyncThunk(
  "zen/updateUserRoles",
  async ({ userId, permissions }, thunkAPI) => {
    try {
      const res = await API.post(`${namespace}users/${userId}/update-role`, {
        permissions,
      });

      thunkAPI.dispatch(
        showNotification({
          message: __('Role updated successfully', 'zenboards'),
          isShow: true,
          type: 'success',
        })
      );
      return res.data;
    } catch (error) {
      thunkAPI.dispatch(
        showNotification({
          message: error?.response?.data?.message ?? error.message,
          isShow: true,
          type: "error",
        })
      );
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ?? error.message
      );
    }
  }
);

export const updateZenboardSettings = createAsyncThunk(
  "settings/updateZenboardSettings",
  async (formData, thunkAPI) => {
    try {
      const response = await makeRequest(`update_settings`, {...formData});
      console.log("update response:", response);
      thunkAPI.dispatch(
        showNotification({
          message: __("Settings updated successfully", "zenboards"),
          isShow: true,
          type: "success",
        })
      );
      return response.data;
    } catch (error) {
      return handleError(thunkAPI, error);
    }
  }
);

const settingSlice = createSlice({
    name: 'settings',
    initialState: {
        data: {},
        profileSettings : null,
        users: [],
        singleUser: null,
        pagination: {
        total: 0,
        total_pages: 0,
        current_page: 1,
        per_page: 10,
        isSettingsFetching: false,
      }
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            .addCase(getSettings.pending, (state, action) => {
              state.isSettingsFetching = true;
            })
            .addCase(getSettings.fulfilled, (state, action) => {
              state.data = action.payload;
              state.isSettingsFetching = false;
            })
            .addCase(getSettings.rejected, (state, action) => {
              state.isSettingsFetching = false;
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

            .addCase(getAllUsers.fulfilled, (state, action) => {
                const { users = [], pagination = {} } = action.payload || {};
                state.users = users;
                state.pagination = pagination;
            })
          .addCase(getSingleUser.fulfilled, (state, action) => {
             state.singleUser = action.payload; 
         })
          
         .addCase(updateUserRoles.fulfilled, (state, action) => {
            const updatedUser = action.payload;
            if (state.singleUser?.id === updatedUser.id) {
            state.singleUser = updatedUser;
            }
          })

        .addCase(updateZenboardSettings.fulfilled, (state,  payload ) => {
        state.data = payload;
      })
    }
});

export default settingSlice.reducer;