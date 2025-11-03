// src/components/PublicLayout.tsx
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { LoginModal } from './LoginModal';
import { RegisterModal } from './RegisterModal';

export function PublicLayout() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);
  const openRegisterModal = () => setIsRegisterModalOpen(true);
  const closeRegisterModal = () => setIsRegisterModalOpen(false);
  const switchToRegister = () => { closeLoginModal(); openRegisterModal(); }
  const switchToLogin = () => { closeRegisterModal(); openLoginModal(); }

  return (
    <div>
      <Header 
        openLogin={openLoginModal} 
        openRegister={openRegisterModal} 
      />
      <main>
        <Outlet />
      </main>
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