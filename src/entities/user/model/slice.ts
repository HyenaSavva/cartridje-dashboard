import { createSlice, createAction } from '@reduxjs/toolkit';
import { User } from './types';

const action = createAction('action');

const initialState: User = {
  credentials: null,
  token: null,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, { payload }) => {
      state.credentials = payload.credentials;
      state.token = payload.token;
    },
  },
  extraReducers: (builder) => {
    // the "map object" notation is deprecated
    builder.addCase(action, () => {});
  },
});

export const selectUserData = (state: RootState) => state.user;
export const { setUser } = userSlice.actions;
