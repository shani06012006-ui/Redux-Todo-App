import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import AddTodo   from './AddTodo';
import TodoList  from './TodoList';
import FilterBar from './FilterBar';

function TodoApp() {
  const dispatch = useDispatch();
  const user     = useSelector((state) => state.auth.user);

  return (
    <div className="todo-app">
      <div className="todo-header">
        <h1> Redux Todo App</h1>
        <div className="user-info">
          <span> {user?.username}</span>
          <button className="logout-btn" onClick={() => dispatch(logout())}>
            Logout
          </button>
        </div>
      </div>

      <AddTodo />
      <FilterBar />
      <TodoList />
    </div>
  );
}

export default TodoApp;