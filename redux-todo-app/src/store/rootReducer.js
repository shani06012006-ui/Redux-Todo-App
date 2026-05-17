import { combineReducers } from 'redux';
import todosReducer   from '../features/todos/todosSlice';
import filtersReducer from '../features/filters/filtersSlice';
import authReducer    from '../features/auth/authSlice';  

export default combineReducers({
  todos:   todosReducer,
  filters: filtersReducer,
  auth:    authReducer,   
});