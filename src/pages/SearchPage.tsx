// src/pages/SearchPage.tsx
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom'; // Hook para ler a URL (?q=...)
import { searchPosts, type Post } from '../services/api';
import { NewsCard } from '../components/NewsCard';
import { toast } from 'react-toastify';
import './HomePage.css'; // Vamos reutilizar o CSS da HomePage (para o grid)

export function SearchPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Hook para ler os parâmetros da URL
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q'); // Pega o valor de "?q="

  // useEffect: Busca as notícias sempre que 'query' (o termo de busca) mudar
  useEffect(() => {
    if (!query) {
      // Se não houver termo de busca, não faz nada
      setPosts([]);
      setIsLoading(false);
      return;
    }

    (async () => {
      try {
        setIsLoading(true);
        setError(null);
        // Chama a nossa nova função da API
        const fetchedPosts = await searchPosts(query); 
        setPosts(fetchedPosts);
      } catch (err) {
        console.error(err);
        setError('Falha ao carregar resultados da busca.');
        toast.error('Não foi possível buscar as notícias.');
      } finally {
        setIsLoading(false);
      }
    })();
  }, [query]); // Dependência: Roda de novo se a busca mudar

  // Função para renderizar o conteúdo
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
      <div className="news-grid">
        {posts.map(post => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>
    );
  };

  return (
    // Reutilizamos o layout da HomePage
    <main className="main-content-area">
      <h2>Resultados da Busca por: "{query}"</h2>
      {renderContent()}
    </main>
  );
}