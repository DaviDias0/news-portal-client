// src/App.tsx
import { Routes, Route } from 'react-router-dom';

// Layouts
import { PublicLayout } from './components/PublicLayout';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';
import { MainLayout } from './components/MainLayout'; 

// Páginas
import { HomePage } from './pages/HomePage';
import { SinglePostPage } from './pages/SinglePostPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminPage } from './pages/AdminPage'; 
import { SearchPage } from './pages/SearchPage';
import { CategoryPage } from './pages/CategoryPage'; // <-- 1. IMPORTAR A NOVA PÁGINA

function App() {
  return (
    <Routes>
      {/* 1. Rotas Públicas (Usam o PublicLayout) */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/noticia/:id" element={<SinglePostPage />} />
        <Route path="/busca" element={<SearchPage />} />
        {/* --- 🚀 2. ADICIONAR A NOVA ROTA DE CATEGORIA --- */}
        <Route path="/categoria/:categoryName" element={<CategoryPage />} />
      </Route>
      
      {/* 2. Rotas Protegidas (Usam o MainLayout) */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/perfil" element={<ProfilePage />} />
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>
        </Route>
      </Route>
      
      {/* 3. Rotas de Erro 404 */}
      <Route path="*" element={<h1>404 | Página Não Encontrada</h1>} />
    </Routes>
  );
}

export default App;