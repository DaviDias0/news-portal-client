// src/components/Sidebar.tsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Sidebar.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export function Sidebar() {
  const { user, logout } = useAuth();
  if (!user) return null;
  const isAdmin = user.role === 'ADMIN';

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>News Portal</h2>
      </div>
      <div className="sidebar-profile">
        <div className="profile-avatar">
          {user.profileImageUrl ? (
            <img 
              src={`${API_URL}${user.profileImageUrl}`} 
              alt={user.name} 
              className="profile-avatar-image"
            />
          ) : (
            <span>{user.name.charAt(0).toUpperCase()}</span>
          )}
        </div>
        <span className="sidebar-username">{user.name}</span>
        {isAdmin && <span className="sidebar-role admin">ADMIN</span>}
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/perfil" end>Meu Perfil</NavLink>
        {isAdmin && (
          <NavLink to="/admin" className="admin-link">Painel Admin</NavLink>
        )}
      </nav>
      <div className="sidebar-footer">
        <button onClick={logout} className="logout-button-sidebar">
          Sair
        </button>
      </div>
    </aside>
  );
}