// src/pages/CategoryPage.tsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom'; // Hook para ler a URL
import { getPostsByCategory, type Post } from '../services/api';
import { NewsCard } from '../components/NewsCard';
import { toast } from 'react-toastify';
import './CategoryPage.css'; // <-- Importa o CSS correto
// (Opcional) Importar skeletons
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import { NewsCardSkeleton } from '../components/NewsCardSkeleton';

const POSTS_PER_PAGE = 9; // 9 posts por página de categoria

export function CategoryPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Estados de Paginação
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  // Pega o nome da categoria da URL (ex: /categoria/tecnologia)
  const { categoryName } = useParams<{ categoryName: string }>();

  // Reseta a página para 1 se a categoria mudar
  useEffect(() => {
    setCurrentPage(1); 
  }, [categoryName]);

  // Busca os dados quando a categoria ou a página mudam
  useEffect(() => {
    if (!categoryName) return; // Não faz nada se a categoria não existir

    window.scrollTo({ top: 0, behavior: 'smooth' });

    (async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Chama a nova função da API
        const response = await getPostsByCategory(categoryName, currentPage, POSTS_PER_PAGE);
        
        setPosts(Array.isArray(response.data) ? response.data : []);
        setTotalPages(response.totalPages || 0);

      } catch (err) {
        console.error(err);
        setError('Falha ao carregar notícias da categoria.');
        toast.error('Não foi possível buscar as notícias.');
        setPosts([]);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [categoryName, currentPage]); // Depende da categoria E da página

  const renderContent = () => {
    if (isLoading) {
      return (
        <SkeletonTheme baseColor="#e5e7eb" highlightColor="#f9fafb">
          <div className="news-grid">
            {Array.from({ length: POSTS_PER_PAGE }).map((_, index) => (
              <NewsCardSkeleton key={index} />
            ))}
          </div>
        </SkeletonTheme>
      );
    }
    if (error) {
      return <p style={{ color: 'var(--color-danger)' }}>{error}</p>;
    }
    if (posts.length === 0) {
      return <p className="category-empty-message">Nenhuma notícia encontrada para a categoria "{categoryName}".</p>;
    }
    return (
      <>
        <div className="news-grid">
          {posts.map(post => (
            <NewsCard key={post.id} post={post} />
          ))}
        </div>

        {/* Botões de Paginação */}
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
            </button>
          </div>
        )}
      </>
    );
  };

  // Capitaliza a primeira letra do nome da categoria para o título
  const capitalizedCategory = categoryName ? categoryName.charAt(0).toUpperCase() + categoryName.slice(1) : '';

  return (
    // CORREÇÃO: Removemos o <main> daqui e usamos um React.Fragment <>.
    // O <main> já existe no PublicLayout.tsx.
    <>
      <div className="category-page-container">
        <h2 className="category-title">{capitalizedCategory}</h2>
        {renderContent()}
      </div>
    </>
  );
}