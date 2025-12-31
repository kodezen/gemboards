import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, handleSliceError, namespace } from "@GemBoardsUtils/helper";
import { __ } from "@wordpress/i18n";

export const getDashboardStatus = createAsyncThunk(
  "gemboards/getDashboardStatus",
  async (_, thunkAPI) => {
    try {
      const response = await API.get(`${namespace}dashboard/stats`);
      return response.data;
    } catch (error) {
      return handleSliceError(thunkAPI, error);
    }
  }
);

export const getDashboardWeekTasks = createAsyncThunk(
  "gemboards/getDashboardWeekTasks",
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
            .addCase(getDashboardWeekTasks.fulfilled, (state, action) => {
                state.data.weekTasks = action.payload;
            })
            .addCase(getDashboardStatus.fulfilled, (state, action) => {
                state.data.statusOverview = action.payload;
            })
    }
});

export default dashboardSlice.reducer;
