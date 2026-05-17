import { createSlice } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], loading: false, error: null },
  reducers: {
    addTodo:    (state, action) => { state.items.push(action.payload); },
    deleteTodo: (state, action) => { state.items = state.items.filter(t => t.id !== action.payload); },
    editTodo:   (state, action) => {
      const todo = state.items.find(t => t.id === action.payload.id);
      if (todo) todo.text = action.payload.text;
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    setLoading: (state, action) => { state.loading = action.payload; },
    setError:   (state, action) => { state.error = action.payload; },
  },
});

export const { addTodo, deleteTodo, editTodo, toggleTodo, setLoading, setError } = todosSlice.actions;
export default todosSlice.reducer;