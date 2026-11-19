// Entry point for the separate CV page at /cv/.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CvPage from './components/CvPage.jsx';
import './cv.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CvPage />
  </StrictMode>
);
