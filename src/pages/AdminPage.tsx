// src/pages/AdminPage.tsx (A versão final com Abas e CRUDs completos)
import React, { useState, useEffect } from 'react';
import { 
  createPost, getPosts, deletePost, updatePost, type Post,
  getAllUsers, deleteUser, updateUserRole, type User 
} from '../services/api';
import { toast } from 'react-toastify';
import './AdminPage.css';

export function AdminPage() {
  const [activeTab, setActiveTab] = useState<'noticias' | 'usuarios'>('noticias');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [isPublished, setIsPublished] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      setIsLoading(true);
      const fetchedPosts = await getPosts();
      setPosts(fetchedPosts);
    } catch (err) { toast.error('Falha ao carregar lista de notícias.'); } 
    finally { setIsLoading(false); }
  };
  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const fetchedUsers = await getAllUsers();
      setUsers(fetchedUsers);
    } catch (err) { toast.error('Falha ao carregar lista de usuários.'); } 
    finally { setIsLoading(false); }
  };

  useEffect(() => {
    if (activeTab === 'noticias') fetchPosts();
    else if (activeTab === 'usuarios') fetchUsers();
  }, [activeTab]);

  const handleCancelEdit = () => {
    setEditingPostId(null);
    setTitle('');
    setSubtitle('');
    setCategory('');
    setContent('');
    setCoverImage(null);
    setIsPublished(true);
    setIsFeatured(false);
    const fileInput = document.getElementById('coverImage') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  };

  const handleEditClick = (post: Post) => {
    setEditingPostId(post.id);
    setTitle(post.title);
    setSubtitle(post.subtitle || '');
    setCategory(post.category);
    setContent(post.content);
    setIsPublished(post.isPublished);
    setIsFeatured(post.isFeatured);
    setCoverImage(null); 
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    if (!editingPostId && !coverImage) {
      toast.warn('A imagem de capa é obrigatória ao criar.');
      setIsSubmitting(false);
      return;
    }
    if (!title || !content || !category) {
      toast.warn('Título, Categoria e Conteúdo são obrigatórios.');
      setIsSubmitting(false);
      return;
    }
    const formData = new FormData();
    formData.append('title', title);
    formData.append('subtitle', subtitle);
    formData.append('category', category);
    formData.append('content', content);
    formData.append('isPublished', String(isPublished));
    formData.append('isFeatured', String(isFeatured));
    if (coverImage) formData.append('coverImage', coverImage);

    try {
      if (editingPostId) {
        await updatePost(editingPostId, formData);
        toast.success('Notícia atualizada!');
      } else {
        await createPost(formData);
        toast.success('Notícia criada!');
      }
      handleCancelEdit();
      fetchPosts();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Erro ao salvar notícia.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (postId: string, postTitle: string) => {
    if (!window.confirm(`Deletar "${postTitle}"?`)) return;
    try {
      await deletePost(postId);
      toast.success('Notícia deletada!');
      setPosts(posts.filter(post => post.id !== postId));
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Erro ao deletar.');
    }
  };

  const handleDeleteUser = async (userId: string, userName: string) => {
    if (!window.confirm(`Deletar "${userName}"?`)) return;
    try {
      await deleteUser(userId);
      toast.success('Usuário deletado!');
      setUsers(users.filter(user => user.id !== userId));
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Erro ao deletar usuário.');
    }
  };

  const handleUpdateRole = async (userId: string, newRole: 'USER' | 'ADMIN') => {
    if (!window.confirm(`Mudar cargo para ${newRole}?`)) return;
    try {
      await updateUserRole(userId, newRole);
      toast.success('Cargo atualizado!');
      setUsers(users.map(user => user.id === userId ? { ...user, role: newRole } : user));
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Erro ao atualizar cargo.');
    }
  };

  return (
    <>
      <div className="admin-tabs">
        <button className={activeTab === 'noticias' ? 'active' : ''} onClick={() => setActiveTab('noticias')}>
          Gerenciar Notícias
        </button>
        <button className={activeTab === 'usuarios' ? 'active' : ''} onClick={() => setActiveTab('usuarios')}>
          Gerenciar Usuários
        </button>
      </div>

      {activeTab === 'noticias' && (
        <>
          <div className="admin-form-container">
            <h2>{editingPostId ? 'Editar Notícia' : 'Criar Nova Notícia'}</h2>
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-group">
                <label htmlFor="title">Título *</label>
                <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} required disabled={isSubmitting} />
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="subtitle">Subtítulo (Opcional)</label>
                  <input type="text" id="subtitle" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} disabled={isSubmitting} />
                </div>
                <div className="form-group">
                  <label htmlFor="category">Categoria *</label>
                  <input type="text" id="category" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Ex: Tecnologia" required disabled={isSubmitting} />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="content">Conteúdo *</label>
                <textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} required disabled={isSubmitting} />
              </div>
              <div className="form-group">
                <label htmlFor="coverImage">{editingPostId ? 'Substituir Imagem (Opcional)' : 'Imagem de Capa *'}</label>
                <input type="file" id="coverImage" accept="image/png, image/jpeg, image/webp" onChange={(e) => setCoverImage(e.target.files ? e.target.files[0] : null)} required={!editingPostId} disabled={isSubmitting} />
              </div>
              <div className="form-row-flags">
                <label htmlFor="isPublished">
                  <input type="checkbox" id="isPublished" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} disabled={isSubmitting} /> Publicar
                </label>
                <label htmlFor="isFeatured">
                  <input type="checkbox" id="isFeatured" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} disabled={isSubmitting} /> Destaque
                </label>
              </div>
              <div className="submit-buttons-row">
                <button type="submit" className="submit-button" disabled={isSubmitting}>
                  {isSubmitting ? (editingPostId ? 'Atualizando...' : 'Publicando...') : (editingPostId ? 'Atualizar Notícia' : 'Publicar Notícia')}
                </button>
                {editingPostId && (<button type="button" className="cancel-button" onClick={handleCancelEdit} disabled={isSubmitting}>Cancelar Edição</button>)}
              </div>
            </form>
          </div>
          <div className="admin-list-container">
            <h2>Lista de Notícias</h2>
            {isLoading ? (<p>Carregando...</p>) : (
              <table className="post-list-table">
                <thead><tr><th>Título</th><th>Categoria</th><th>Status</th><th>Ações</th></tr></thead>
                <tbody>
                  {posts.length === 0 ? (
                    <tr><td colSpan={4}>Nenhuma notícia criada ainda.</td></tr>
                  ) : (
                    posts.map(post => (
                      <tr key={post.id}>
                        <td>{post.title}</td>
                        <td>{post.category}</td>
                        <td>{post.isPublished ? 'Publicado' : 'Rascunho'}</td>
                        <td className="action-buttons">
                          <button className="edit-button" onClick={() => handleEditClick(post)}>Editar</button>
                          <button className="delete-button" onClick={() => handleDelete(post.id, post.title)}>Deletar</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}

      {activeTab === 'usuarios' && (
        <div className="admin-list-container">
          <h2>Gerenciar Usuários</h2>
          {isLoading ? (<p>Carregando lista de usuários...</p>) : (
            <table className="user-list-table">
              <thead><tr><th>Nome</th><th>Email</th><th>Cargo (Role)</th><th>Ações</th></tr></thead>
              <tbody>
                {users.length === 0 ? (
                  <tr><td colSpan={4}>Nenhum usuário encontrado.</td></tr>
                ) : (
                  users.map(user => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        {user.role === 'ADMIN' ? (
                          <button className="role-button admin" onClick={() => handleUpdateRole(user.id, 'USER')}>ADMIN</button>
                        ) : (
                          <button className="role-button user" onClick={() => handleUpdateRole(user.id, 'ADMIN')}>USER</button>
                        )}
                      </td>
                      <td className="action-buttons">
                        <button className="delete-button" onClick={() => handleDeleteUser(user.id, user.name)}>Deletar</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      )}
    </>
  );
}