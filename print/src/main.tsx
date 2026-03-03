import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// Safe global polyfill for libraries that expect it
if (typeof window !== 'undefined' && typeof (window as any).global === 'undefined') {
  (window as any).global = new Proxy(window, {
    set(target, prop, value) {
      if (prop === 'fetch') return true; // Ignore attempts to overwrite fetch
      try {
        (target as any)[prop] = value;
      } catch (e) {
        // Silently fail for other read-only properties
      }
      return true;
    }
  });
}

import { AuthProvider } from './context/AuthContext';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
