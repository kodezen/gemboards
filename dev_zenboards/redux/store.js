import { configureStore } from '@reduxjs/toolkit';
import logger from 'redux-logger';

import boardReducer from './slices/BoardSlice/BoardSlice';

let middleware = [];
if ( process.env.NODE_ENV !== 'production' ) {
	middleware = [ logger ];
}

const store = configureStore( {
	reducer: {
		boards: boardReducer
	},
	middleware: ( getDefaultMiddleware ) =>
		getDefaultMiddleware().concat( ...middleware ),
} );

export default store;
