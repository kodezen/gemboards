import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, handleSliceError, namespace } from "@ZUtils/helper";
import { __ } from "@wordpress/i18n";

export const getDashboardOverview = createAsyncThunk(
  "zenboards/getDashboardOverview",
  async (_, thunkAPI) => {
    try {
      const response = await API.get(`${namespace}dashboard/overview`);
      return response.data;
    } catch (error) {
      return handleSliceError(thunkAPI, error);
    }
  }
);
export const getDashboardStatusOverview = createAsyncThunk(
  "zenboards/getDashboardStatusOverview",
  async (_, thunkAPI) => {
    try {
      const response = await API.get(`${namespace}dashboard/status-overview`);
      return response.data;
    } catch (error) {
      return handleSliceError(thunkAPI, error);
    }
  }
);
export const getDashboardWeekTasks = createAsyncThunk(
  "zenboards/getDashboardWeekTasks",
  async (_, thunkAPI) => {
    try {
      const response = await API.get(`${namespace}dashboard/current-week-tasks`);
      return response.data;
    } catch (error) {
      return handleSliceError(thunkAPI, error);
    }
  }
);

const dashboardSlice = createSlice({
    name: 'dashboard',
    initialState: {
        data: {
            overview : [],
            weekTasks : [],
            statusOverview : null
        },
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getDashboardOverview.fulfilled, (state, action) => {
                state.data.overview = [action.payload];
            })
            .addCase(getDashboardWeekTasks.fulfilled, (state, action) => {
                state.data.weekTasks = [action.payload];
            })
            .addCase(getDashboardStatusOverview.fulfilled, (state, action) => {
                state.data.statusOverview = [action.payload];
            })
    }
});

export default dashboardSlice.reducer;