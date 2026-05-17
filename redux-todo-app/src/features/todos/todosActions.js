export const ADD_TODO    = 'todos/ADD_TODO';
export const DELETE_TODO = 'todos/DELETE_TODO';
export const EDIT_TODO   = 'todos/EDIT_TODO';
export const TOGGLE_TODO = 'todos/TOGGLE_TODO';


export const addTodo    = (text) => ({ type: ADD_TODO, payload: { id: Date.now(), text, completed: false } });
export const deleteTodo = (id)   => ({ type: DELETE_TODO, payload: id });
export const editTodo   = (id, text) => ({ type: EDIT_TODO, payload: { id, text } });
export const toggleTodo = (id)   => ({ type: TOGGLE_TODO, payload: id });