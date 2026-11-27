import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { iniciarCola } from './lib/cola.js';
import { push } from './lib/push.js';
import { registrarServiceWorker } from './lib/pwa.js';
import { sesion } from './lib/sesion.js';
import './estilos/app.css';
import './estilos/muro.css';

registrarServiceWorker();
if (sesion.activa()) push.sincronizar();
iniciarCola();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
