import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { installUiSounds } from './lib/sound';
import './styles.css';

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element');

installUiSounds();

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
