// Entry point: mounts the React app into #root in index.html.
// The shared stylesheet is linked from index.html so the static case-study pages can use it too.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './orbit.css';
import './contact.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
