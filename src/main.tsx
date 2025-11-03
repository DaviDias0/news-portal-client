// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import 'react-loading-skeleton/dist/skeleton.css' // <-- ADICIONE ESTA LINHA

// 1. Importar o BrowserRouter
import { BrowserRouter } from 'react-router-dom';
// 2. Importar o AuthProvider
import { AuthProvider } from './contexts/AuthContext';
// 3. Importar o Toastify
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// 4. Importar o Modal (para acessibilidade)
import Modal from 'react-modal';

// Informa ao react-modal qual é o elemento raiz (#root)
Modal.setAppElement('#root');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
        <ToastContainer
          position="bottom-right"
          autoClose={4000}
          theme="dark"
        />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);