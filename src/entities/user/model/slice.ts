import { createSlice, createAction } from '@reduxjs/toolkit';
import { User, UserThemes } from './types';

const action = createAction('action');

const initialState: User = {
  credentials: null,
  theme: UserThemes.LIGHT,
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
    setTheme: (state, { payload }) => {
      state.theme = payload;
    },
    deleteUser: (state) => {
      state.credentials = null;
      state.token = null;
    },
  },
  extraReducers: (builder) => {
    // the "map object" notation is deprecated
    builder.addCase(action, () => {});
  },
});

export const selectUserData = (state: RootState) => state.user;
export const { setUser, setTheme, deleteUser } = userSlice.actions;
