import { configureStore } from '@reduxjs/toolkit';
import logger from 'redux-logger';

import notificationReducer from './slices/notificationSlice/notificationSlice';
import boardReducer from './slices/BoardSlice/BoardSlice';
import userReducer from './slices/userSlice/userSlice';

let middleware = [];
if ( process.env.NODE_ENV !== 'production' ) {
	middleware = [ logger ];
}

const store = configureStore( {
	reducer: {
		users: userReducer,
		boards: boardReducer,
		notification: notificationReducer,
	},
	middleware: ( getDefaultMiddleware ) =>
		getDefaultMiddleware().concat( ...middleware ),
} );

export default store;
