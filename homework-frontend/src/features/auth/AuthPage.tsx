import type { FormEvent} from "react";
import { useState, useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import './auth.css';
import { clearError, loginUser, registerUser } from "../user/userSlice"

export const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useAppDispatch();

  const { error, loading } = useAppSelector((state) => state.user);

  useEffect(() => {
    dispatch(clearError());
  }, [isLogin, dispatch]);

  const onHandleSubmit = (event: FormEvent) => {
    event.preventDefault();
    isLogin
      ? dispatch(loginUser({username, password}))
      : dispatch(registerUser({username, password}));
  }

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setUsername('');
    setPassword('');
  };

  return (
    <section className="auth">
        <h1 className="auth__title">
          {isLogin ? "Sign into" : "Sign up to"}
          <img src="/logo.png" alt="chat-logo" height="50"/>
        </h1>
        <form className="auth__form" onSubmit={onHandleSubmit}>
          <label htmlFor='username' className="auth__form-label">
            Username:
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            required
          />
          <label htmlFor="password" className="auth__form-label">
            Password:
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />

          {error && (
            <div className="auth__error">
              <span className="auth__error-icon">⚠️</span>
              <span className="auth__error-message">{error}</span>
            </div>
          )}
          <button type="submit">{isLogin ? 'Sign in' : 'Sign up'}</button>
          {loading && (
            <>
              <span className="spinner"></span>
              {isLogin ? 'Signing in...' : 'Signing up...'}
            </>
          )}
        </form>
      <button className="auth__toggle" onClick={toggleMode}>
        {isLogin
          ? "Don't have an account? Sign up"
          : "Already have an account? Sign in"}
      </button>
    </section>
  )
}