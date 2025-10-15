import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, handleSliceError, namespace } from "@ZUtils/helper";

export const fetchAllNotifications = createAsyncThunk(
	"zenBoards/fetchAllNotifications",
	async (thunkAPI) => {
		try {
			const res = await API.get(`${namespace}notifications?page=1&per_page=100`);
			return res?.data;
		} catch (e) {
			return handleSliceError(thunkAPI, e);
		}
	}
);

export const markNotificationAsRead = createAsyncThunk(
	"zenBoards/markNotificationAsRead",
	async ({notification_id }, thunkAPI) => {
		try {
			const params = {
				notification_id
			}
			await API.post(`${namespace}notifications/${notification_id}`, {
				...params
			});
			thunkAPI.dispatch(fetchAllNotifications())
			return {notification_id};
		} catch (e) {
			return handleSliceError(thunkAPI, e);
		}
	}
);

const userNotificationSlice = createSlice( {
	name: 'userNotification',
	initialState: {
		page: 0,
		per_page: 0,
		total: 0,
		records: [],
		unread: 0
	},
	reducers: {},
	extraReducers: (builder) => {
		builder.addCase(fetchAllNotifications.fulfilled, (state, { payload }) => {
			state.records = payload
		});
		builder.addCase(markNotificationAsRead.fulfilled, (state, { payload }) => {
			state.records = state.records.map(item => {
				if(parseInt(item.id) === parseInt(payload.notification_id)) {
					return {
						...item,
						is_read: `${payload.is_read}`
					}
				}
			});
		});
	}
} );

export const { socketNotification } = userNotificationSlice.actions;
export default userNotificationSlice.reducer;
