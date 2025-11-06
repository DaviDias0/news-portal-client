import React from 'react';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <p>© 2025 Portal de Notícias. Todos os direitos reservados por Davi Dias (GitHub: DaviDias0).</p>
        <nav className="footer-links">
          {/* Você pode adicionar links para páginas estáticas aqui no futuro */}
          <a href="#">Sobre nós</a>
          <a href="#">Contato</a>
          <a href="#">Política de Privacidade</a>
        </nav>
      </div>
    </footer>
  );
};