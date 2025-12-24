import { configureStore } from '@reduxjs/toolkit';
import logger from 'redux-logger';

import notificationReducer from './slices/notificationSlice/notificationSlice';
import settingReducer from './slices/settingSlice/settingSlice';
import boardReducer from './slices/BoardSlice/BoardSlice';
import userReducer from './slices/userSlice/userSlice';
import tasksReducer from './slices/tasksSlice/tasksSlice';
import projectReducer from './slices/projectSlice/projectSlice';
import dashboardReducer from './slices/dashboardSlice/dashboardSlice';
import authReducer from './slices/authSlice/authSlice';
import userNotificationReducer from './slices/userNotificationSlice/userNotificationSlice';
import upgradeToProReducer from './slices/upgradeToProSlice/upgradeToProSlice';
import menuReducer from './slices/menuSlice/menuSlice';

let middleware = [];
if ( process.env.NODE_ENV !== 'production' ) {
	middleware = [ logger ];
}

const store = configureStore( {
	reducer: {
		dashboard: dashboardReducer,
		auth: authReducer,
		users: userReducer,
		projects: projectReducer,
		boards: boardReducer,
		tasks: tasksReducer,
		notification: notificationReducer,
		settings: settingReducer,
		userNotifications: userNotificationReducer,
		upgradeToPro: upgradeToProReducer,
		menu: menuReducer,
	},
	middleware: ( getDefaultMiddleware ) =>
		getDefaultMiddleware().concat( ...middleware ),
} );

export default store;
