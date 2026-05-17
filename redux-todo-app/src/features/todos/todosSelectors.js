import { createSelector } from '@reduxjs/toolkit'; 

const selectTodos  = (state) => state.todos.items;
const selectFilter = (state) => state.filters.status;

export const selectFilteredTodos = createSelector(
  [selectTodos, selectFilter],
  (todos, filter) => {
    if (filter === 'active')    return todos.filter(t => !t.completed);
    if (filter === 'completed') return todos.filter(t => t.completed);
    return todos;
  }
);