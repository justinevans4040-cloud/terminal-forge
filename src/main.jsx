import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { LicenseGate } from './license/LicenseGate.jsx';
import './index.css';
import './styles/forged-hud.css';
import './styles/titan-motion.css';
import './styles/mission-ui.css';
import './styles/forged-nav-rail.css';
import './styles/forged-borderless.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LicenseGate>
      <App />
    </LicenseGate>
  </React.StrictMode>,
);
