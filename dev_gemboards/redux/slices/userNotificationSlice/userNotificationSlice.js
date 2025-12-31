import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API, current_user_id, handleSliceError, namespace, plugin_root_url, site_url } from "@GemBoardsUtils/helper";

export const fetchAllNotifications = createAsyncThunk(
	"gemboards/fetchAllNotifications",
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
	"gemboards/markNotificationAsRead",
	async ({ notification_id }, thunkAPI) => {
		try {
			const response = await API.post(`${namespace}notifications/${notification_id}`);
			return { notification_id, is_read: response?.data?.is_read };
		} catch (e) {
			return handleSliceError(thunkAPI, e);
		}
	}
);

export const fetchMembersForNotification = createAsyncThunk(
	"gemboards/fetchMembersForNotification",
	async (thunkAPI) => {
		if (current_user_id === "0" || !current_user_id) return;
		try {
			const response = await API.get(`${namespace}users`);
			return response?.data?.users;
		} catch (e) {
			return handleSliceError(thunkAPI, e);
		}
	}
);

const userNotificationSlice = createSlice({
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
		builder
			.addCase(fetchAllNotifications.fulfilled, (state, { payload }) => {
				state.records = payload
			})
			.addCase(markNotificationAsRead.fulfilled, (state, { payload }) => {
				state.records.data = state.records.data.map(item => {
					if (parseInt(item.id) === parseInt(payload.notification_id)) {
						return {
							...item,
							is_read: payload.is_read
						}
					}
					return item;
				});
			})
			.addCase(fetchMembersForNotification.fulfilled, (state, { payload }) => {
				state.mentionFormatData = payload.map(item => {
					return {
						key: item.first_name + " " + item.last_name,
						value: item.username,
						id: parseInt(item.id),
						avatar: item.avatar_url ? site_url + item.avatar_url : plugin_root_url + "/assets/images/avatar_placeholder.png"
					}
				})
			});
	}
});

export const { socketNotification } = userNotificationSlice.actions;
export default userNotificationSlice.reducer;
