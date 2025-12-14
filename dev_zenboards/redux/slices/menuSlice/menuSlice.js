import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { __ } from "@wordpress/i18n";
import { API, handleSliceError, namespace } from "@ZBUtils/helper";

export const fetchMenus = createAsyncThunk('zenboards/fetchMenus', async (thunkAPI) => {
    try {
        const response = await API.get(`${namespace}workspace-menu`);
        return response.data;
    } catch (error) {
        return handleSliceError(thunkAPI, error)
    }
});

const menuSlice = createSlice({
    name: 'menu',
    initialState: {
        data: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
          .addCase(fetchMenus.fulfilled, (state, action) => {
              state.data = action.payload;
          })
    },
})


export default menuSlice.reducer;