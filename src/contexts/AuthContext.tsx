// src/contexts/AuthContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode, // Importação de tipo corrigida
  useMemo,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { useNavigate } from 'react-router-dom';
// Importamos 'api' e as funções que o contexto usa DIRETAMENTE
import { api, getProfile, apiLoginUser, registerUser } from '../services/api'; 
import type { User } from '../services/api';
import { toast } from 'react-toastify';

// Tipos que o 'api.ts' (e as páginas) vão precisar importar
export type LoginData = {
  email: string;
  password: string;
};

export type RegisterData = {
  name: string;
  email: string;
  password: string;
};

// A "forma" do nosso contexto
interface AuthContextType {
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>; // Para a ProfilePage
  isAuthenticated: boolean;
  loading: boolean;
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
}

// Cria o contexto
const AuthContext = createContext<AuthContextType | null>(null);

// O "provedor" que embrulha a aplicação
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true); // Começa true para verificar o token
  const navigate = useNavigate();

  // Efeito que roda uma vez: Verifica se há um token no localStorage
  useEffect(() => {
    async function loadUserFromToken() {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          // Define o token como padrão para todos os pedidos futuros do 'api'
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          // Busca o perfil do usuário para validar o token
          const response = await getProfile();
          setUser(response); // Token válido, usuário logado
        } catch (error) {
          console.error('Falha ao validar token:', error);
          localStorage.removeItem('token'); // Token inválido/expirado
        }
      }
      setLoading(false); // Termina o carregamento inicial
    }
    loadUserFromToken();
  }, []);

  // Função de Login
  const login = async (data: LoginData) => {
    const { token } = await apiLoginUser(data); // Chama a API
    localStorage.setItem('token', token);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    const profileResponse = await getProfile();
    setUser(profileResponse);
  };

  // Função de Registro
  const register = async (data: RegisterData) => {
    await registerUser(data); // Apenas regista, não faz login
  };

  // Função de Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    navigate('/'); // Envia o usuário para a Home
  };

  // Memoiza o valor para evitar re-renderizações desnecessárias
  const value = useMemo(() => ({
    user,
    setUser, // Partilha a função setUser
    isAuthenticated: !!user,
    loading,
    login,
    register,
    logout,
  }), [user, loading]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// O Hook customizado que usamos nas páginas
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) { throw new Error('useAuth deve ser usado dentro de um AuthProvider'); }
  return context;
}