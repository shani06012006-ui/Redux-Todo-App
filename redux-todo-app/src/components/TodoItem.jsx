import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTodo, toggleTodo, editTodo } from '../features/todos/todosSlice';

function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText]   = useState(todo.text);

  const handleSave = () => {
    if (editText.trim()) dispatch(editTodo({ id: todo.id, text: editText }));
    setIsEditing(false);
  };

  return (
    <li className="todo-item">
      <input type="checkbox" checked={todo.completed} onChange={() => dispatch(toggleTodo(todo.id))} />

      {isEditing ? (
        <input className="edit-input" value={editText} onChange={(e) => setEditText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSave()} autoFocus />
      ) : (
        <span className={todo.completed ? 'completed' : ''}>{todo.text}</span>
      )}

      <button onClick={isEditing ? handleSave : () => setIsEditing(true)}>{isEditing ? 'Save' : 'Edit'}</button>
      <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
    </li>
  );
}
export default TodoItem;