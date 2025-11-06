import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header'; // O seu header
import { LoginModal } from './LoginModal'; // O seu modal
import { RegisterModal } from './RegisterModal'; // O seu modal

// --- IMPORTAÇÕES QUE ESTAVAM FALTANDO ---
import { Footer } from './Footer/Footer'; // O nosso novo footer
import { PublicSidebar } from './PublicSidebar/PublicSidebar'; // A nossa nova sidebar
import './PublicLayout.css'; // O CSS que cria o 70/30

export function PublicLayout() {
  // --- SUA LÓGICA DE MODAL (MANTIDA 100%) ---
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);
  const openRegisterModal = () => setIsRegisterModalOpen(true);
  const closeRegisterModal = () => setIsRegisterModalOpen(false);
  const switchToRegister = () => { closeLoginModal(); openRegisterModal(); }
  const switchToLogin = () => { closeRegisterModal(); openRegisterModal(); }
  // --- FIM DA LÓGICA DE MODAL ---

  return (
    // 1. CORREÇÃO: Usamos o <div className="public-layout-grid">
    <div className="public-layout-grid">
      
      {/* 2. O Header vai na área 'header' */}
      <Header 
        openLogin={openLoginModal} 
        openRegister={openRegisterModal} 
      />
      
      {/* 3. O <main> tem a classe 'main-content-area' (onde o seu HomePage.tsx e CategoryPage.tsx aparecem) */}
      <main className="main-content-area">
        <Outlet /> 
      </main>

      {/* 4. Adicionamos a nova Sidebar (área 'sidebar') */}
      <PublicSidebar />

      {/* 5. Adicionamos o novo Footer (área 'footer') */}
      <Footer />

      {/* 6. Seus modais continuam aqui, funcionando perfeitamente. */}
      {/* (O CSS Grid não afeta modais, que usam 'position: fixed') */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onRequestClose={closeLoginModal}
        switchToRegister={switchToRegister}
      />
      <RegisterModal
        isOpen={isRegisterModalOpen}
        onRequestClose={closeRegisterModal}
        switchToLogin={switchToLogin}
      />
    </div>
  );
}