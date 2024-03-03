import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { userSlice } from '@/entities/user';
import { baseApi } from '@/shared/api';

const persistConfig = {
  key: 'root',
  storage,
};

const rootReducer = combineReducers({
  [userSlice.name]: userSlice.reducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

export const persistedReducer = persistReducer(persistConfig, rootReducer);
