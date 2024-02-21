import { combineReducers } from '@reduxjs/toolkit';
import { userSlice } from '@/entities/user';
import { baseApi } from '@/shared/api';

export const rootReducer = combineReducers({
  [userSlice.name]: userSlice.reducer,
  [baseApi.reducerPath]: baseApi.reducer,
});
