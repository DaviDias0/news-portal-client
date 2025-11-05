// src/components/Header.tsx
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom'; // <-- 1. Importar Link
import './Header.css'; 

interface HeaderProps {
  openLogin: () => void;
  openRegister: () => void;
}

export function Header({ openLogin, openRegister }: HeaderProps) {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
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
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/busca?q=${searchQuery}`);
    setSearchQuery('');
  };

  return (
    <header className="main-header">
      <h1 className="header-logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
        News Portal
      </h1>
      
      {/* --- 🚀 2. ADICIONAR O MENU DE NAVEGAÇÃO --- */}
      <nav className="header-nav">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/categoria/Tecnologia" className="nav-link">Tecnologia</Link>
        <Link to="/categoria/Esportes" className="nav-link">Esportes</Link>
        <Link to="/categoria/Mundo" className="nav-link">Mundo</Link>
        <Link to="/categoria/Economia" className="nav-link">Economia</Link>
        {/* Adicione mais categorias se quiser */}
      </nav>
      {/* --- FIM DO MENU --- */}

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