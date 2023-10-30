import { createSlice, createAsyncThunk, createAction } from '@reduxjs/toolkit';

const action = createAction('action');

export const userSlice = createSlice({
  name: 'user',
  initialState: {},
  reducers: {},
  extraReducers: (builder) => {
    // the "map object" notation is deprecated
    builder.addCase(action, () => {});
  },
});
