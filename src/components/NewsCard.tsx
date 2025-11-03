// src/components/NewsCard.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import type { Post } from '../services/api'; 
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import './NewsCard.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

interface NewsCardProps {
  post: Post;
}

export function NewsCard({ post }: NewsCardProps) {
  const formattedDate = formatDistanceToNow(new Date(post.createdAt), {
    addSuffix: true,
    locale: ptBR,
  });

  return (
    <Link to={`/noticia/${post.id}`} className="news-card">
      <div className="card-image-container">
        <img
          src={`${API_URL}${post.coverImageUrl}`}
          alt={post.title}
          className="card-image"
          loading="lazy"
        />
        <span className="card-category">{post.category}</span>
      </div>
      <div className="card-content">
        <h3 className="card-title">{post.title}</h3>
        {post.subtitle && <p className="card-subtitle">{post.subtitle}</p>}
        <div className="card-meta">
          <span className="card-author">Por {post.author.name}</span>
          <span className="card-date">{formattedDate}</span>
        </div>
      </div>
    </Link>
  );
}