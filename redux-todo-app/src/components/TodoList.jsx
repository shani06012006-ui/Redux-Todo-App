import { useSelector } from 'react-redux';
import { selectFilteredTodos } from '../features/todos/todosSelectors';
import TodoItem from './TodoItem';

function TodoList() {
  const todos   = useSelector(selectFilteredTodos);
  const loading = useSelector((state) => state.todos.loading);
  const error   = useSelector((state) => state.todos.error);

  if (loading) return <p className="loading">Loading tasks...</p>;
  if (error)   return <p className="error">Error: {error}</p>;
  if (todos.length === 0) return <p className="empty-message">No tasks found. Add one above! </p>;

  return (
    <ul className="todo-list">
      {todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)}
    </ul>
  );
}
export default TodoList;