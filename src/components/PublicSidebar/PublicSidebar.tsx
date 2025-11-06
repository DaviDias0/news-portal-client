import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './PublicSidebar.css';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

// CORREÇÃO: Adicionamos 'type' antes de 'Post'
import { getPosts, type Post } from '../../services/api'; 

export const PublicSidebar = () => {
  // 1. Estados para os dados e carregamento
  const [latestPosts, setLatestPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  // 2. useEffect para buscar os dados na montagem
  useEffect(() => {
    const fetchLatestPosts = async () => {
      try {
        setLoading(true);
        // Busca a página 1, com limite de 5, e status 'published' (padrão)
        const response = await getPosts(1, 5); 
        setLatestPosts(response.data);
      } catch (error) {
        console.error('Erro ao buscar últimas notícias:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLatestPosts();
  }, []); // O array vazio garante que rode apenas uma vez

  // 3. Renderização condicional
  const renderContent = () => {
    if (loading) {
      // Usando o Skeleton
      return <Skeleton count={5} height={30} style={{ marginBottom: '10px' }} />;
    }

    if (latestPosts.length === 0) {
      return <p>Nenhuma notícia encontrada.</p>;
    }

    // 4. Renderiza os links reais usando Link do react-router-dom
    return (
      <ul className="sidebar-list">
        {latestPosts.map(post => (
          <li key={post.id}>
            <Link to={`/noticia/${post.id}`}>
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <aside className="public-sidebar-container">
      <section className="sidebar-widget">
        <h3 className="sidebar-title">Últimas Notícias</h3>
        {renderContent()}
      </section>
      
      {/* TODO: Adicionar widget "Mais Lidas" no futuro */}
    </aside>
  );
};