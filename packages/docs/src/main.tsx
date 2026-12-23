import '@seh-ui/react/styles.css';
import '@seh-ui/react/global.css';
import './docs.css';

import * as React from 'react';
import { createRoot } from 'react-dom/client';

import { App } from './app';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
