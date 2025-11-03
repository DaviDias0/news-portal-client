// src/components/NewsCardSkeleton.tsx
import React from 'react';
import Skeleton from 'react-loading-skeleton';
import './NewsCard.css'; // Vamos reutilizar o CSS do card real

export function NewsCardSkeleton() {
  return (
    <div className="news-card" aria-hidden="true">
      <div className="card-image-container">
        {/* Skeleton para a imagem (16:9) */}
        <Skeleton height="100%" style={{ position: 'absolute', top: 0, left: 0 }} />
        {/* Skeleton para a categoria */}
        <span className="card-category" style={{ backgroundColor: '#ccc' }}>
          <Skeleton width={80} />
        </span>
      </div>
      <div className="card-content">
        <h3 className="card-title">
          <Skeleton count={2} /> {/* Duas linhas para o título */}
        </h3>
        <div className="card-meta">
          <span className="card-author"><Skeleton width={120} /></span>
          <span className="card-date"><Skeleton width={70} /></span>
        </div>
      </div>
    </div>
  );
}