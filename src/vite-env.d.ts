/// <reference types="vite/client" />

// Diz ao TypeScript que qualquer importação que termine em .css é válida
declare module '*.css';

// Segurança extra para os módulos do Swiper
declare module 'swiper/css';
declare module 'swiper/css/navigation';
declare module 'swiper/css/pagination';
declare module 'swiper/css/effect-fade';