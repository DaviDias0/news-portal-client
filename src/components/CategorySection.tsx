import React from 'react';
import { type Post } from '../services/api';
import { NewsCard } from './NewsCard';
import { Link } from 'react-router-dom';
import './CategorySection.css'; // Vamos criar este CSS

interface CategorySectionProps {
  title: string;
  posts: Post[];
  categoryLink: string; // Link para a página da categoria (ex: /categoria/tecnologia)
}

export function CategorySection({ title, posts, categoryLink }: CategorySectionProps) {
  if (!posts || posts.length === 0) {
    return null; // Não renderiza nada se não houver posts
  }

  return (
    <section className="category-section">
      <header className="category-section-header">
        <h2>{title}</h2>
        <Link to={categoryLink} className="see-all-link">
          Ver mais &rarr;
        </Link>
      </header>
      <div className="news-grid">
        {/* Mostra apenas os posts (usando a mesma classe de grid) */}
        {posts.map(post => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}