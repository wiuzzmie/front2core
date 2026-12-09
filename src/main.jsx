// ENTRY POINT
// This is the first JavaScript file the browser runs (index.html loads it).
// Its only job: load global styles and render <App /> into <div id="root">.

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import App from './App.jsx';

// StrictMode adds extra checks during development (it never affects production).
// It may run some code twice in dev on purpose, to reveal hidden bugs.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
