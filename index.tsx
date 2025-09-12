/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './src/App';
import AuthModule from './auth/AuthModule';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

// This logic will render the full app with login flow in development,
// and only the plugin display page in a production environment.
// Fix: Cast `import.meta` to `any` to resolve TypeScript error about missing `env` property.
if ((import.meta as any)?.env?.PROD) {
  root.render(<App />);
} else {
  root.render(<AuthModule />);
}
