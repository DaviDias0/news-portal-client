// src/components/Header.tsx (Completo com Barra de Busca)
import React, { useState } from 'react'; // <-- 1. Importar useState
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Header.css'; 

interface HeaderProps {
  openLogin: () => void;
  openRegister: () => void;
}

export function Header({ openLogin, openRegister }: HeaderProps) {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  // --- 2. NOVO Estado para a Busca ---
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/'); 
  };
  const handleProfileClick = () => {
    navigate('/perfil');
  };
  const handleLogoClick = () => {
    navigate('/');
  };

  // --- 3. NOVA Função para a Busca ---
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Impede o recarregamento da página
    if (!searchQuery.trim()) return; // Não busca se estiver vazio
    
    // Navega para a página de busca, passando o termo na URL
    navigate(`/busca?q=${searchQuery}`);
    setSearchQuery(''); // Limpa a barra de busca
  };

  return (
    <header className="main-header">
      <h1 className="header-logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
        News Portal
      </h1>

      {/* --- 4. NOVO Formulário de Busca --- */}
      <form className="search-form" onSubmit={handleSearchSubmit}>
        <input 
          type="text" 
          placeholder="Buscar notícias..." 
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">Buscar</button>
      </form>
      
      <div className="auth-controls">
        {isAuthenticated ? (
          <>
            <span className="welcome-message">
              Olá, {user?.name?.split(' ')[0] || user?.email.split('@')[0]}!
            </span>
            <button onClick={handleProfileClick} className="profile-button">
              Perfil
            </button>
            <button onClick={handleLogout} className="logout-button">
              Sair
            </button>
          </>
        ) : (
          <>
            <button onClick={openLogin} className="login-button">
              Entrar
            </button>
            <button onClick={openRegister} className="register-button">
              Cadastrar
            </button>
          </>
        )}
      </div>
    </header>
  );
}