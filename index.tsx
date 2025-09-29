/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './src/App';
import AuthModule from './auth/AuthModule';
import { idbClearAll } from './src/utils/idb'
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
idbClearAll();

if ((import.meta as any)?.env?.PROD) {
  root.render(<App />);
} else {
  root.render(<AuthModule />);
}
