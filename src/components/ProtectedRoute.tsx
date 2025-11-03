// src/components/ProtectedRoute.tsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';

export function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null; // Aguarda a verificação do token
  if (!isAuthenticated) {
    toast.warn('Você precisa estar logado para aceder a esta página.');
    return <Navigate to="/" replace />; 
  }
  return <Outlet />;
}

export function AdminRoute() {
  const { user, isAuthenticated, loading } = useAuth();
  if (loading) return null; 
  if (!isAuthenticated || user?.role !== 'ADMIN') {
    toast.error('Acesso negado. Apenas administradores.');
    return <Navigate to="/" replace />; 
  }
  return <Outlet />;
}