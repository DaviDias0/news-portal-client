// src/pages/SinglePostPage.tsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPostById, getCommentsByPostId, createComment, type Post, type Comment } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import './SinglePostPage.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const Avatar = ({ user }: { user: { name: string, profileImageUrl: string | null } }) => (
  <div className="comment-avatar">
    {user.profileImageUrl ? (
      <img src={`${API_URL}${user.profileImageUrl}`} alt={user.name} />
    ) : (
      <span>{user.name.charAt(0).toUpperCase()}</span>
    )}
  </div>
);

export function SinglePostPage() {
  const { id: postId } = useParams<{ id: string }>();
  const { isAuthenticated, user } = useAuth(); 

  const [post, setPost] = useState<Post | null>(null);
  const [isLoadingPost, setIsLoadingPost] = useState(true);

  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoadingComments, setIsLoadingComments] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  useEffect(() => {
    if (!postId) return;
    const fetchPost = async () => {
      try {
        setIsLoadingPost(true);
        const fetchedPost = await getPostById(postId);
        setPost(fetchedPost);
      } catch (err) {
        toast.error("Não foi possível carregar esta notícia.");
      } finally {
        setIsLoadingPost(false);
      }
    };
    const fetchComments = async () => {
      try {
        setIsLoadingComments(true);
        const fetchedComments = await getCommentsByPostId(postId);
        setComments(fetchedComments);
      } catch (err) {
        toast.error("Não foi possível carregar os comentários.");
      } finally {
        setIsLoadingComments(false);
      }
    };
    fetchPost();
    fetchComments();
  }, [postId]);

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !postId) return;
    setIsSubmittingComment(true);
    try {
      const createdComment = await createComment(postId, newComment);
      setComments([createdComment, ...comments]); // Adiciona no topo
      setNewComment('');
      toast.success("Comentário enviado!");
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || "Erro ao enviar comentário.";
      toast.error(errorMsg);
    } finally {
      setIsSubmittingComment(false);
    }
  };

  if (isLoadingPost) return <p className="post-message">Carregando notícia...</p>;
  if (!post) return <p className="post-message">Notícia não encontrada.</p>;

  const formattedDate = format(new Date(post.createdAt), "dd 'de' MMMM 'de' yyyy, 'às' HH:mm", { 
    locale: ptBR 
  });

  return (
    <div className="post-page-layout">
      <article className="post-container">
        <header className="post-header">
          <Link to={`/categoria/${post.category}`} className="post-category">
            {post.category}
          </Link>
          <h1 className="post-title">{post.title}</h1>
          {post.subtitle && <h2 className="post-subtitle">{post.subtitle}</h2>}
          <div className="post-meta">
            Por <span className="post-author">{post.author.name}</span> | Publicado em {formattedDate}
          </div>
        </header>
        <img 
          src={`${API_URL}${post.coverImageUrl}`} 
          alt={post.title} 
          className="post-cover-image" 
        />
        <div 
          className="post-content"
          dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }}
        />
      </article>

      <section className="comments-section">
        <h3>Comentários ({comments.length})</h3>
        {isAuthenticated && user ? (
          <form onSubmit={handleCommentSubmit} className="comment-form">
            <div className="comment-form-input">
              <Avatar user={user} />
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Escreva seu comentário..."
                rows={3}
                disabled={isSubmittingComment}
                required
              />
            </div>
            <button type="submit" disabled={isSubmittingComment}>
              {isSubmittingComment ? 'Enviando...' : 'Enviar Comentário'}
            </button>
          </form>
        ) : (
          <p className="comment-login-prompt">
            Você precisa estar logado para comentar.
          </p>
        )}
        <div className="comment-list">
          {isLoadingComments ? (
            <p>Carregando comentários...</p>
          ) : comments.length === 0 ? (
            <p>Seja o primeiro a comentar!</p>
          ) : (
            comments.map(comment => (
              <div key={comment.id} className="comment-item">
                <Avatar user={comment.author} />
                <div className="comment-body">
                  <div className="comment-header">
                    <span className="comment-author-name">{comment.author.name}</span>
                    <span className="comment-date">
                      {formatDistanceToNow(new Date(comment.createdAt), { locale: ptBR, addSuffix: true })}
                    </span>
                  </div>
                  <p className="comment-content">{comment.content}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}