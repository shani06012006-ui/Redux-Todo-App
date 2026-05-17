import { useSelector } from 'react-redux';
import TodoApp from './components/TodoApp';
import Login   from './components/Login';

function App() {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  return isLoggedIn ? <TodoApp /> : <Login />;
}

export default App;