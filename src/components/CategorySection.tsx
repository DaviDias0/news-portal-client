import React from 'react';
import { Link } from 'react-router-dom';
import { type Post } from '../services/api';
// Você vai precisar de um componente NewsCard para isso funcionar
import { NewsCard } from './NewsCard'; 
import './CategorySection.css';

interface CategorySectionProps {
  title: string;
  posts: Post[];
  categoryLink: string;
}

export const CategorySection: React.FC<CategorySectionProps> = ({ title, posts, categoryLink }) => {
  return (
    <section className="category-section">
      <div className="category-section-header">
        <h2>{title}</h2>
        <Link to={categoryLink} className="see-all-link">
          Ver tudo &raquo;
        </Link>
      </div>
      
      {/* Este .news-grid é o que organiza os 4 cards */}
      <div className="news-grid">
        {posts.map(post => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
};