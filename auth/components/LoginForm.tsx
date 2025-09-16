/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState } from 'react';
import FormContainer from './FormContainer';

interface LoginFormProps {
  onLogin: (loginData: { username: string; password: string; remember: boolean }) => void;
  loading: boolean;
  error: string | null;
}

function LoginForm({ onLogin, loading, error }: LoginFormProps) {
    const [username, setUsername] = useState('timofey');
    const [password, setPassword] = useState('TraTra12!');
    const [remember, setRemember] = useState(true);
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onLogin({ username, password, remember });
    }

    return (
    <FormContainer title="Anymaint login" onSubmit={handleSubmit}>
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        <div className="mb-3">
          <label htmlFor="username" className="form-label mb-1">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="e.g., john.doe"
            aria-label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="form-control"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label mb-1">Password</label>
          <div className="input-group with-focus">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              placeholder="Password"
              aria-label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="form-control"
              autoComplete="new-password"
            />
            <span
              className="input-group-text text-muted bg-transparent border-start-0"
              onClick={() => setShowPassword(v => !v)}
              role="button"
              aria-label="Toggle password visibility"
              style={{ cursor: 'pointer' }}
            >
              <i className={`far ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
            </span>
          </div>
        </div>
        <div className="form-check mb-3">
            <input 
                type="checkbox" 
                id="remember" 
                name="remember" 
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="form-check-input"
            />
            <label htmlFor="remember" className="form-check-label">Remember me</label>
        </div>
        <button type="submit" disabled={loading} className="btn btn-primary w-100">{loading ? 'Logging in...' : 'Login'}</button>

        <hr className="my-4" />
    </FormContainer>
  );
}

export default LoginForm;