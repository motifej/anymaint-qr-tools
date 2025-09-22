/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect } from 'react';
import LoginForm from './components/LoginForm';
import PluginForm from './components/PluginForm';
import App from '../src/App';
import * as auth from '../coreApi/auth';
import LogoutButton from './components/LogoutButton';


function AuthModule() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLaunched, setIsLaunched] = useState(false);
  const [queryParams, setQueryParams] = useState<Record<string, string> | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('_token');
    if (token) {
      setIsLoggedIn(true);
    }
    setIsCheckingSession(false);
  }, []);

  const handleLogin = async (loginData: { username: string, password: string, remember: boolean }) => {
    setIsLoggingIn(true);
    setLoginError(null);
    try {
      const response = await auth.login(loginData);

      if (response.token && response.user?.company) {
        localStorage.setItem('_token', response.token);
        localStorage.setItem('_company', response.user.company?._id);

        setIsLoggedIn(true);
        setIsLaunched(false);
      } else {
        throw new Error('Invalid response from login API.');
      }
    } catch (error) {
      setLoginError('Invalid username or password. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLaunch = (params: { [key: string]: string | boolean }) => {
    const queryParams: Record<string, string> = {};
    for (const key in params) {
        if (Object.prototype.hasOwnProperty.call(params, key)) {
            queryParams[key] = String(params[key]);
        }
    }
    setQueryParams(queryParams);
    setIsLaunched(true);
  };

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setIsLaunched(false);
    setQueryParams(null);
  };

  if (isCheckingSession) {
      return <div className="loading-container">Checking session...</div>;
  }

  if (!isLoggedIn) {
      return <LoginForm onLogin={handleLogin} loading={isLoggingIn} error={loginError} />;
  }

  return (
    <>
      <LogoutButton onLogout={handleLogout} />
      <div className="main-content-wrapper">
        {isLaunched 
          ? <App params={queryParams} /> 
          : <PluginForm onLaunch={handleLaunch} />
        }
      </div>
    </>
  );
}

export default AuthModule;
