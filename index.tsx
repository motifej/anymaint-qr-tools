/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './src/App';
import AuthModule from './auth/AuthModule';

const root = ReactDOM.createRoot(document.getElementById('root'));

// This logic will render the full app with login flow in development,
// and only the plugin display page in a production environment.
if (process.env.NODE_ENV === 'production') {
  root.render(<App />);
} else {
  root.render(<AuthModule />);
}