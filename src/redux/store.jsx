// store.js
import { configureStore } from '@reduxjs/toolkit';
import { api } from './services/api';
import authReducer from './Slices/AuthSlice'
import { campusApi } from './services/campusApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [api.reducerPath]: api.reducer,
    [campusApi.reducerPath]: campusApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});