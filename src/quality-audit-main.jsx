// Entry point for the Quality Audit case study at /projects/quality-audit/.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import QualityAuditPage from './components/QualityAuditPage.jsx';
import './quality-audit.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QualityAuditPage />
  </StrictMode>
);
