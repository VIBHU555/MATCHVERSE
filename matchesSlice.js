import { createSlice } from '@reduxjs/toolkit';

const matchesSlice = createSlice({
  name: 'matches',
  initialState: { owner: null, liked: [], passed: [] },
  reducers: {
    loadActions(state, action) {
      state.owner = action.payload.email;
      state.liked = action.payload.liked;
      state.passed = action.payload.passed;
    },
    likeProfile(state, action) {
      if (!state.liked.includes(action.payload)) state.liked.push(action.payload);
    },
    passProfile(state, action) {
      if (!state.passed.includes(action.payload)) state.passed.push(action.payload);
    },
    unlikeProfile(state, action) {
      state.liked = state.liked.filter((id) => id !== action.payload);
    },
    resetActions(state) {
      state.liked = [];
      state.passed = [];
    }
  }
});

export const { loadActions, likeProfile, passProfile, unlikeProfile, resetActions } = matchesSlice.actions;
export default matchesSlice.reducer;
