import { configureStore } from '@reduxjs/toolkit';
import matchesReducer from './matchesSlice';
import { saveActions, getCurrentUser } from '../utils/storage';

export const store = configureStore({ reducer: { matches: matchesReducer } });

store.subscribe(() => {
  const { owner, liked, passed } = store.getState().matches;
  const user = getCurrentUser();
  if (owner && user && user.email === owner) saveActions(owner, { liked, passed });
});
