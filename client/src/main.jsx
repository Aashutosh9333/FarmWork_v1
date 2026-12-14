/*
 * WHY THIS FILE EXISTS: React entry point; mounts App into #root and loads global CSS.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: createRoot, StrictMode, BrowserRouter wrapper, AuthProvider later, import index.css.
 * WHAT DOES NOT GO HERE: Page UI, API calls, routing table details (routes/).
 * CONNECTED TO: index.html, App.jsx, index.css, context/AuthContext.jsx
 * BUILD PHASE / TODO ORDER: Phase 1 starter
 */

import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
