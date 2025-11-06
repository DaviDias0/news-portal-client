import axios from 'axios';
// O import do 'jwt-decode' estava com 'type', mas ele é usado como valor (função)
import { jwtDecode, type JwtPayload } from 'jwt-decode'; 
import type { LoginData, RegisterData } from '../contexts/AuthContext'; 

// --- INTERFACES DE TIPO ---
export interface User {
  id: string; 
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
  profileImageUrl: string | null;
  createdAt: string;
}
export interface Post {
  id: string; 
  title: string;
  subtitle: string | null;
  content: string;
  category: string;
  coverImageUrl: string;
  isPublished: boolean;
  isFeatured: boolean;
  createdAt: string;
  authorId: string; 
  author: {
    id: string;
    name: string;
  };
}
export interface Comment {
  id: string;
  content: string;
  createdAt: string;
  authorId: string;
  postId: string;
  author: {
    id: string;
    name: string;
    profileImageUrl: string | null;
  };
}
export interface DecodedToken extends JwtPayload {
  id: string;
  email: string;
  role: 'USER' | 'ADMIN';
}
export interface PaginatedResponse<T> {
  data: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
}

// --- CONFIGURAÇÃO DO AXIOS ---
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
export const api = axios.create({
  baseURL: API_URL,
});
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- FUNÇÕES DE AUTENTICAÇÃO ---
export async function apiLoginUser(data: LoginData): Promise<{ token: string }> {
  try {
    const response = await api.post<{ token: string }>('/auth/login', data);
    return response.data;
  } catch (error) {
    console.error('API: Erro no login:', error);
    throw error;
  }
}
export async function registerUser(data: RegisterData): Promise<User> {
  try {
    const response = await api.post<User>('/auth/register', data);
    return response.data;
  } catch (error) {
    console.error('API: Erro no registro:', error);
    throw error;
  }
}
export async function getProfile(): Promise<User> {
  try {
    const response = await api.get<User>('/auth/profile');
    return response.data;
  } catch (error) {
    console.error('API: Erro ao buscar perfil:', error);
    throw error;
  }
}
export const updateProfilePicture = async (
  formData: FormData
): Promise<User> => {
  try {
    const response = await api.patch<User>('/auth/profile/picture', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('API: Erro ao atualizar foto de perfil:', error);
    throw error;
  }
};

// --- FUNÇÕES DE NOTÍCIAS (POSTS) ---
export async function getPosts(
  page: number,
  limit: number,
  status?: string,
  category?: string // <-- 🚀 NOVO PARÂMETRO DA FASE 2
): Promise<PaginatedResponse<Post>> {
  try {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });
    if (status) {
      params.append('status', status); 
    }
    if (category) { // <-- 🚀 LÓGICA DO NOVO PARÂMETRO
      params.append('category', category);
    }
    const response = await api.get<PaginatedResponse<Post>>(`/posts?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error('API: Erro ao buscar notícias:', error);
    throw error;
  }
}

export async function getPostById(postId: string): Promise<Post> {
  try {
    const response = await api.get<Post>(`/posts/${postId}`);
    return response.data;
  } catch (error) {
    console.error(`API: Erro ao buscar notícia ${postId}:`, error);
    throw error;
  }
}

export async function getPostsByCategory(
  categoryName: string,
  page: number,
  limit: number
): Promise<PaginatedResponse<Post>> {
  try {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });
    const response = await api.get<PaginatedResponse<Post>>(
      `/posts/category/${categoryName}?${params.toString()}`
    );
    return response.data;
  } catch (error) {
    console.error(`API: Erro ao buscar categoria ${categoryName}:`, error);
    throw error;
  }
}

export async function createPost(formData: FormData): Promise<Post> {
  try {
    const response = await api.post<Post>('/posts', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('API: Erro ao criar notícia:', error);
    throw error;
  }
}
export async function updatePost(postId: string, formData: FormData): Promise<Post> {
  try {
    const response = await api.put<Post>(`/posts/${postId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error(`API: Erro ao atualizar post ${postId}:`, error);
    throw error;
  }
}
export async function deletePost(postId: string): Promise<void> {
  try {
    await api.delete(`/posts/${postId}`);
  } catch (error) {
    console.error(`API: Erro ao deletar post ${postId}:`, error);
    throw error;
  }
}

// --- FUNÇÕES DE ADMIN (Gestão de Usuários) ---
export const getAllUsers = async (
  page: number,
  limit: number
): Promise<PaginatedResponse<User>> => {
  try {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });
    const response = await api.get<PaginatedResponse<User>>(`/admin/users?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error('API: Erro ao chamar getAllUsers:', error);
    throw error;
  }
};
export const deleteUser = async (userId: string): Promise<void> => {
  try {
    await api.delete(`/admin/users/${userId}`);
  } catch (error) {
    console.error(`API: Erro ao chamar deleteUser para ID: ${userId}:`, error);
    throw error;
  }
};
export const updateUserRole = async (
  userId: string,
  role: 'USER' | 'ADMIN'
): Promise<User> => {
  try {
    const response = await api.put<User>(`/admin/users/${userId}/role`, { role });
    return response.data;
  } catch (error) {
    console.error(`API: Erro ao chamar updateUserRole para ID: ${userId}:`, error);
    throw error;
  }
};

// --- FUNÇÕES DE COMENTÁRIOS ---
export async function getCommentsByPostId(postId: string): Promise<Comment[]> {
  try {
    const response = await api.get<Comment[]>(`/posts/${postId}/comments`);
    return response.data;
  } catch (error) {
    console.error(`API: Erro ao buscar comentários para o post ${postId}:`, error);
    throw error;
  }
}
export async function createComment(postId: string, content: string): Promise<Comment> {
  try {
    const response = await api.post<Comment>(`/posts/${postId}/comments`, {
      content: content,
    });
    return response.data;
  } catch (error) {
    console.error(`API: Erro ao criar comentário no post ${postId}:`, error);
    throw error;
  }
}

// --- FUNÇÃO DE BUSCA ---
export async function searchPosts(
  query: string,
  page: number,
  limit: number,
  status?: string
): Promise<PaginatedResponse<Post>> {
  try {
    const params: { q: string, page: string, limit: string, status?: string } = {
      q: query,
      page: String(page),
      limit: String(limit)
    };
    if (status) {
      params.status = status;
    }
    
    const response = await api.get<PaginatedResponse<Post>>('/posts/search', {
      params: params,
    });
    return response.data;
  } catch (error) {
    console.error(`API: Erro ao buscar por "${query}":`, error);
    throw error;
  }
}