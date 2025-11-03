// src/components/RegisterModal.tsx
import React, { useState } from 'react';
import Modal from 'react-modal';
import { useAuth, type RegisterData } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import './AuthModal.css'; // Importa o CSS partilhado

interface RegisterModalProps {
  isOpen: boolean;
  onRequestClose: () => void;
  switchToLogin: () => void;
}

export function RegisterModal({ isOpen, onRequestClose, switchToLogin }: RegisterModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.warn('Preencha todos os campos.');
      return;
    }
    if (password.length < 6) {
      toast.warn('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    setIsLoading(true);
    try {
      await register({ name, email, password });
      toast.success('Conta criada com sucesso! Faça o login.');
      onRequestClose();
      switchToLogin();
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || 'Erro ao criar conta.';
      toast.error(errorMsg);
      setIsLoading(false);
    }
  };

  const handleAfterClose = () => {
    setName('');
    setEmail('');
    setPassword('');
    setIsLoading(false);
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      onAfterClose={handleAfterClose}
      contentLabel="Register Modal"
      className="auth-modal-content"
      overlayClassName="auth-modal-overlay"
      ariaHideApp={false}
    >
      <div className="auth-form-box">
        <h2>Criar Conta</h2>
        <button onClick={onRequestClose} className="close-modal-button" aria-label="Fechar">&times;</button>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="register-name">Nome</label>
            <input type="text" id="register-name" value={name} onChange={(e) => setName(e.target.value)} required disabled={isLoading} />
          </div>
          <div className="form-group">
            <label htmlFor="register-email">E-mail</label>
            <input type="email" id="register-email" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={isLoading} />
          </div>
          <div className="form-group">
            <label htmlFor="register-password">Senha</label>
            <input type="password" id="register-password" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={isLoading} />
          </div>
          <button type="submit" className="auth-button" disabled={isLoading}>
            {isLoading ? 'Criando...' : 'Registrar'}
          </button>
        </form>
        <p className="auth-switch-link">
          Já tem uma conta? <button onClick={switchToLogin}>Faça login</button>
        </p>
      </div>
    </Modal>
  );
}