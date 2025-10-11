import { configureStore } from '@reduxjs/toolkit';
import logger from 'redux-logger';

import notificationReducer from './slices/notificationSlice/notificationSlice';
import settingReducer from './slices/settingSlice/settingSlice';
import boardReducer from './slices/BoardSlice/BoardSlice';
import userReducer from './slices/userSlice/userSlice';
import tasksReducer from './slices/tasksSlice/tasksSlice';
import projectReducer from './slices/projectSlice/projectSlice';
import folderReducer from './slices/folderSlice/folderSlice';

let middleware = [];
if ( process.env.NODE_ENV !== 'production' ) {
	middleware = [ logger ];
}

const store = configureStore( {
	reducer: {
		users: userReducer,
		projects: projectReducer,
		folders: folderReducer,
		boards: boardReducer,
		tasks: tasksReducer,
		notification: notificationReducer,
		settings: settingReducer,
	},
	middleware: ( getDefaultMiddleware ) =>
		getDefaultMiddleware().concat( ...middleware ),
} );

export default store;
