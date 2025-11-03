// src/components/LoginModal.tsx
import React, { useState } from 'react';
import Modal from 'react-modal';
import { useAuth, type LoginData } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import './AuthModal.css'; // Importa o CSS partilhado

interface LoginModalProps {
  isOpen: boolean;
  onRequestClose: () => void;
  switchToRegister: () => void;
}

export function LoginModal({ isOpen, onRequestClose, switchToRegister }: LoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.warn('Preencha e-mail e senha.');
      return;
    }
    setIsLoading(true);
    try {
      await login({ email, password });
      toast.success('Login bem-sucedido!');
      onRequestClose();
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || 'Erro ao fazer login.';
      toast.error(errorMsg);
      setIsLoading(false);
    }
  };

  const handleAfterClose = () => {
    setEmail('');
    setPassword('');
    setIsLoading(false);
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      onAfterClose={handleAfterClose}
      contentLabel="Login Modal"
      className="auth-modal-content"
      overlayClassName="auth-modal-overlay"
      ariaHideApp={false}
    >
      <div className="auth-form-box">
        <h2>Entrar</h2>
        <button onClick={onRequestClose} className="close-modal-button" aria-label="Fechar">&times;</button>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="login-email">E-mail</label>
            <input type="email" id="login-email" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={isLoading} />
          </div>
          <div className="form-group">
            <label htmlFor="login-password">Senha</label>
            <input type="password" id="login-password" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={isLoading} />
          </div>
          <button type="submit" className="auth-button" disabled={isLoading}>
            {isLoading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
        <p className="auth-switch-link">
          Não tem uma conta? <button onClick={switchToRegister}>Crie uma agora</button>
        </p>
      </div>
    </Modal>
  );
}