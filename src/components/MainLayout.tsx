// src/components/MainLayout.tsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import './MainLayout.css'; 

export function MainLayout() {
  return (
    <div className="layout-container">
      <Sidebar /> 
      <main className="layout-content">
        <Outlet />
      </main>
    </div>
  );
}