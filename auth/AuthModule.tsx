/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect } from 'react';
import LoginForm from './components/LoginForm';
import PluginForm from './components/PluginForm';
import App from '../src/App';
import * as auth from '../coreApi/auth';

function AuthModule() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState(null);
  const [pluginName, setPluginName] = useState(null);
  const [isLaunched, setIsLaunched] = useState(false);
  const [queryParams, setQueryParams] = useState(null);

  useEffect(() => {
    // Check for token on initial load
    const token = localStorage.getItem('_token');
    if (token) {
      setIsLoggedIn(true);
    }
    setIsCheckingSession(false); // Finished checking for token
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      // Fetch metadata only if logged in
      fetch('/metadata.json')
        .then(res => res.json())
        .then(data => setPluginName(data.name))
        .catch(err => console.error("Failed to fetch metadata:", err));
    }
  }, [isLoggedIn]);

  const handleLogin = async (loginData) => {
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

  const handleLaunch = (params) => {
    setQueryParams(params);
    setIsLaunched(true);
  };

  if (isCheckingSession) {
      return <div className="loading-container">Checking session...</div>;
  }

  if (!isLoggedIn) {
      return <LoginForm onLogin={handleLogin} loading={isLoggingIn} error={loginError} />;
  }
  
  // If logged in:
  if (pluginName === null) {
      return <div className="loading-container">Loading Plugin...</div>; // Still fetching metadata
  }

  if (isLaunched) {
      return <App params={queryParams} />;
  }

  // Default page after login
  return <PluginForm pluginName={pluginName} onLaunch={handleLaunch} />;
}

export default AuthModule;
