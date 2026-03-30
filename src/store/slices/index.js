import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], 
  activeCategory: 'all', 
  filters: {
    important: false,
    completed: false,
    scheduled: false
  }
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState, 
  reducers: {
    editTask: (state, action) => {
      const { id, title, dueDate, dueTime, isImportant } = action.payload;
      const task = state.items.find(t => t.id === id);
      if (task) {
        task.title = title;
        task.dueDate = dueDate;
        task.dueTime = dueTime;
        task.isImportant = isImportant;
      }
    },
    addTask: (state, action) => {
      state.items.push({
        ...action.payload, 
        isDeleted: false
      });
    },
    moveToTrash: (state, action) => {
      const task = state.items.find(t => t.id === action.payload);
      if (task) {
        task.isDeleted = true;
      }
    }, 
    restoreTask: (state, action) => {
      const task = state.items.find(t =>t.id === action.payload);
      if (task)
      {
        task.isDeleted = false;
      }
    }, 
    deleteTask: (state, action) => {
      state.items = state.items.filter(t => t.id !== action.payload);
    },
    toggleComplete: (state, action) => {
      const task = state.items.find(t => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    toggleImportant: (state, action) => {
      const task = state.items.find(t => t.id === action.payload);
      if (task) task.isImportant = !task.isImportant;
    },
    setActiveCategory: (state, action) => {
      state.activeCategory = action.payload;
    },
    toggleFilter: (state, action) => {
      const filterName = action.payload; // 'important' або 'completed'
      state.filters[filterName] = !state.filters[filterName];
    }
  }
});

export const { 
  addTask, 
  deleteTask, 
  moveToTrash, 
  restoreTask,
  toggleComplete, 
  toggleImportant, 
  setActiveCategory, 
  toggleFilter, 
  editTask 
} = tasksSlice.actions;

export default tasksSlice.reducer;