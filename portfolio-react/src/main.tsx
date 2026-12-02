import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/portfolio.css';
import './styles/scroll-fixes.css';
import './styles/ui-polish.css';
import './styles/mobile-design.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
