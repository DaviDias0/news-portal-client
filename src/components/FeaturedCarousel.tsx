// src/components/FeaturedCarousel.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import type { Post } from '../services/api';
import './FeaturedCarousel.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

interface FeaturedCarouselProps {
  posts: Post[];
}

export function FeaturedCarousel({ posts }: FeaturedCarouselProps) {
  if (posts.length === 0) return null;

  return (
    <div className="carousel-container">
      <h2>Destaques</h2>
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        className="featured-swiper"
      >
        {posts.map((post) => (
          <SwiperSlide key={post.id} className="carousel-slide">
            <img
              src={`${API_URL}${post.coverImageUrl}`}
              alt={post.title}
              className="slide-image"
            />
            <div className="slide-overlay"></div>
            <div className="slide-content">
              <span className="slide-category">{post.category}</span>
              <h3 className="slide-title">{post.title}</h3>
              {post.subtitle && <p className="slide-subtitle">{post.subtitle}</p>}
              <Link to={`/noticia/${post.id}`} className="slide-button">
                Ler Mais
              </Link>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}