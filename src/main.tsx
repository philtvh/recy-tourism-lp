import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { installGoogleTranslateReactPatch } from './utils/googleTranslate';
import App from './App';
import './styles.css';

installGoogleTranslateReactPatch();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
