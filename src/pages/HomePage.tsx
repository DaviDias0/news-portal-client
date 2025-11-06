import React, { useState, useEffect } from 'react';
import { getPosts, type Post } from '../services/api'; 
import { FeaturedCarousel } from '../components/FeaturedCarousel';
import { toast } from 'react-toastify';
import './HomePage.css'; 
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import { NewsCardSkeleton } from '../components/NewsCardSkeleton';
import { CategorySection } from '../components/CategorySection'; // <-- 1. Importar novo componente

// Define quantas notícias queremos para cada seção
const CAROUSEL_LIMIT = 5;
const CATEGORY_LIMIT = 4; // 4 cards por seção

export function HomePage() {
  // --- 2. Estados separados para cada seção ---
  const [featuredPosts, setFeaturedPosts] = useState<Post[]>([]);
  const [techPosts, setTechPosts] = useState<Post[]>([]);
  const [sportsPosts, setSportsPosts] = useState<Post[]>([]);
  // (Adicione mais estados se quiser mais seções, ex: economyPosts)

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- 3. useEffect refatorado para buscar tudo em paralelo ---
  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Busca todas as seções de uma vez
        const [
          featuredResponse,
          techResponse,
          sportsResponse
        ] = await Promise.all([
          // Busca posts (página 1, limite 5) - Filtraremos os 'isFeatured' localmente
          getPosts(1, CAROUSEL_LIMIT), 
          // Busca Top 4 de Tecnologia
          getPosts(1, CATEGORY_LIMIT, undefined, 'Tecnologia'),
          // Busca Top 4 de Esportes
          getPosts(1, CATEGORY_LIMIT, undefined, 'Esportes'),
        ]);
        
        // Filtra e define os posts do Carrossel
        setFeaturedPosts(
          Array.isArray(featuredResponse.data) 
            ? featuredResponse.data.filter(p => p.isFeatured) 
            : []
        );
        
        // Define os posts de Tecnologia
        setTechPosts(Array.isArray(techResponse.data) ? techResponse.data : []);
        // Define os posts de Esportes
        setSportsPosts(Array.isArray(sportsResponse.data) ? sportsResponse.data : []);

      } catch (err) {
        console.error(err);
        setError('Falha ao carregar notícias.');
        toast.error('Não foi possível buscar as notícias.');
      } finally {
        setIsLoading(false);
      }
    })();
  }, []); // Roda apenas uma vez

  const renderContent = () => {
    // --- 4. Skeleton atualizado para o novo layout ---
    if (isLoading) {
      return (
        <SkeletonTheme baseColor="#e5e7eb" highlightColor="#f9fafb">
          {/* Skeleton do Carrossel */}
          <Skeleton height={450} style={{ borderRadius: '12px', marginBottom: '2.5rem' }} />
          
          {/* Skeleton da primeira seção */}
          <h2><Skeleton width={300} /></h2>
          <div className="news-grid" style={{ marginBottom: '2rem' }}>
            {Array.from({ length: CATEGORY_LIMIT }).map((_, index) => (
              <NewsCardSkeleton key={index} />
            ))}
          </div>
          
          {/* Skeleton da segunda seção */}
          <h2><Skeleton width={300} /></h2>
          <div className="news-grid">
            {Array.from({ length: CATEGORY_LIMIT }).map((_, index) => (
              <NewsCardSkeleton key={index} />
            ))}
          </div>
        </SkeletonTheme>
      );
    }
    
    if (error) return <p style={{ color: 'var(--color-danger)' }}>{error}</p>;

    // --- 5. Renderização final (sem paginação) ---
    return (
      <div className="homepage-content">
        {/* O Carrossel continua no topo */}
        {featuredPosts.length > 0 && (
          <section className="carousel-section">
            <FeaturedCarousel posts={featuredPosts} />
          </section>
        )}
        
        {/* Seções de Categoria */}
        {techPosts.length > 0 && (
          <CategorySection 
            title="Tecnologia" 
            posts={techPosts} 
            categoryLink="/categoria/Tecnologia"
          />
        )}
        
        {sportsPosts.length > 0 && (
          <CategorySection 
            title="Esportes" 
            posts={sportsPosts} 
            categoryLink="/categoria/Esportes"
          />
        )}
        
        {/* Removemos o feed antigo e os botões de paginação */}
      </div>
    );
  };

  return (
    // Esta <main> herda o "grid-area: main" do PublicLayout.css
    <main className="main-content-area">
      {renderContent()}
    </main>
  );
}