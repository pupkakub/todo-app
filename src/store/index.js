import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './slices/index.js';

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});