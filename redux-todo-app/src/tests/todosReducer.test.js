import todosReducer from '../features/todos/todosReducer';
import { ADD_TODO, DELETE_TODO, TOGGLE_TODO } from '../features/todos/todosActions';

describe('todosReducer', () => {
  it('should return initial state', () => {
    expect(todosReducer(undefined, {})).toEqual([]);
  });

  it('should handle ADD_TODO', () => {
    const action = { type: ADD_TODO, payload: { id: 1, text: 'Test', completed: false } };
    expect(todosReducer([], action)).toHaveLength(1);
  });

  it('should handle DELETE_TODO', () => {
    const state  = [{ id: 1, text: 'Test', completed: false }];
    const action = { type: DELETE_TODO, payload: 1 };
    expect(todosReducer(state, action)).toEqual([]);
  });

  it('should handle TOGGLE_TODO', () => {
    const state  = [{ id: 1, text: 'Test', completed: false }];
    const action = { type: TOGGLE_TODO, payload: 1 };
    expect(todosReducer(state, action)[0].completed).toBe(true);
  });
});