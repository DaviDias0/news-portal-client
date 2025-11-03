// src/pages/HomePage.tsx (com Skeletons)
import React, { useState, useEffect } from 'react';
import { getPosts, type Post } from '../services/api'; 
import { NewsCard } from '../components/NewsCard';
import { FeaturedCarousel } from '../components/FeaturedCarousel';
import { toast } from 'react-toastify';
import './HomePage.css'; 

// --- 1. Importar Skeletons ---
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import { NewsCardSkeleton } from '../components/NewsCardSkeleton';

export function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Atraso artificial de 1 segundo para *ver* o skeleton (apenas para teste)
    // Em produção, remova o setTimeout
    const timer = setTimeout(() => {
      (async () => {
        try {
          setIsLoading(true);
          setError(null);
          const fetchedPosts = await getPosts();
          setPosts(fetchedPosts);
        } catch (err) {
          console.error(err);
          setError('Falha ao carregar notícias.');
          toast.error('Não foi possível buscar as notícias.');
        } finally {
          setIsLoading(false);
        }
      })();
    }, 1000); // 1000ms = 1 segundo
    return () => clearTimeout(timer); // Limpa o timer
  }, []); 

  const renderContent = () => {
    // --- 2. MUDANÇA: Se estiver carregando... ---
    if (isLoading) {
      return (
        <SkeletonTheme baseColor="#e5e7eb" highlightColor="#f9fafb"> {/* Cores claras do nosso tema */}
          {/* Skeleton do Carrossel */}
          <Skeleton height={450} style={{ borderRadius: '12px', marginBottom: '2.5rem' }} />
          
          <h2><Skeleton width={300} /></h2>
          <div className="news-grid">
            {/* Cria 6 "esqueletos" de cards */}
            {Array.from({ length: 6 }).map((_, index) => (
              <NewsCardSkeleton key={index} />
            ))}
          </div>
        </SkeletonTheme>
      );
    }
    
    // --- (Resto da função igual) ---
    if (error) return <p style={{ color: 'var(--color-danger)' }}>{error}</p>;
    if (posts.length === 0) return <p>Nenhuma notícia encontrada.</p>;

    const featuredPosts = posts.filter(post => post.isFeatured && post.isPublished);
    const gridPosts = posts.filter(post => !post.isFeatured && post.isPublished);
    
    return (
      <>
        {featuredPosts.length > 0 && (
          <FeaturedCarousel posts={featuredPosts} />
        )}
        <h2>Últimas Notícias</h2>
        {gridPosts.length === 0 ? (
          <p>Nenhuma notícia regular encontrada.</p>
        ) : (
          <div className="news-grid">
            {gridPosts.map(post => (
              <NewsCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </>
    );
  };

  return (
    <main className="main-content-area">
      {renderContent()}
    </main>
  );
}