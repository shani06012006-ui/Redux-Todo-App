import { configureStore } from '@reduxjs/toolkit'; 
import rootReducer from './rootReducer';
import loggerMiddleware from './middleware/logger';

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});

export default store;