import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../features/auth/authSlice';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const error    = useSelector((state) => state.auth.error);

  const handleLogin = () => {
    if (!username || !password) return;
    dispatch(login({ username, password }));
  };

  return (
    <div className="login-wrapper">
      <div className="login-box">
        <div className="login-icon"></div>
        <h2>Redux Todo App</h2>
        <p className="login-subtitle">Sign in to manage your tasks</p>

        {error && <p className="login-error"> {error}</p>}

        <div className="login-form">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          />
          <button onClick={handleLogin}>Login</button>
        </div>

        <p className="login-hint">
          Use <strong>admin</strong> / <strong>1234</strong> to login
        </p>
      </div>
    </div>
  );
}

export default Login;