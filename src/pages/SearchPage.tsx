// src/pages/SearchPage.tsx (COMPLETO E LIMPO)
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchPosts, type Post } from '../services/api';
import { NewsCard } from '../components/NewsCard';
import { toast } from 'react-toastify';
import './HomePage.css'; // Reutiliza o CSS

const SEARCH_LIMIT = 9;

export function SearchPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');

  useEffect(() => {
    setCurrentPage(1); 
  }, [query]);

  useEffect(() => {
    if (!query) {
      setPosts([]);
      setIsLoading(false);
      return;
    }

    (async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const response = await searchPosts(query, currentPage, SEARCH_LIMIT); 
        
        setPosts(Array.isArray(response.data) ? response.data : []);
        setTotalPages(response.totalPages || 0);

      } catch (err) {
        console.error(err);
        setError('Falha ao carregar resultados da busca.');
        toast.error('Não foi possível buscar as notícias.');
        setPosts([]);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [query, currentPage]);

  const renderContent = () => {
    if (isLoading) {
      return <p>Buscando por "{query}"...</p>; 
    }
    if (error) {
      return <p style={{ color: 'var(--color-danger)' }}>{error}</p>;
    }
    if (posts.length === 0) {
      return <p>Nenhuma notícia encontrada para "{query}".</p>;
    }
    return (
      <>
        <div className="news-grid">
          {posts.map(post => (
            <NewsCard key={post.id} post={post} />
          ))}
        </div>

        {totalPages > 1 && (
          <div className="pagination-controls">
            <button
              onClick={() => setCurrentPage(prev => prev - 1)}
              disabled={currentPage === 1 || isLoading}
            >
              Anterior
            </button>
            <span>Página {currentPage} de {totalPages}</span>
            <button
              onClick={() => setCurrentPage(prev => prev + 1)}
              disabled={currentPage === totalPages || isLoading}
            >
              Próxima
A           </button>
          </div>
        )}
      </>
    );
  };

  return (
    <main className="main-content-area">
      <h2>Resultados da Busca por: "{query}"</h2>
      {renderContent()}
    </main>
  );
}