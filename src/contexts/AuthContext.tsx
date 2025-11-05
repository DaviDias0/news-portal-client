import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    type ReactNode,
    useMemo,
    type Dispatch,
    type SetStateAction,
} from 'react';
import { useNavigate } from 'react-router-dom';
// Corrigindo o caminho de volta (este é o mais provável)
import { api, getProfile, apiLoginUser, registerUser } from '../services/api'; 
import type { User } from '../services/api';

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
// ATUALIZADO para incluir o controle dos modais
export interface AuthContextType {
    user: User | null;
    setUser: Dispatch<SetStateAction<User | null>>;
    isAuthenticated: boolean;
    loading: boolean;
    login: (data: LoginData) => Promise<void>;
    register: (data: RegisterData) => Promise<void>;
    logout: () => void;

    // --- NOVAS PROPRIEDADES ---
    isLoginModalOpen: boolean;
    isRegisterModalOpen: boolean;
    openLogin: () => void;
    closeLogin: () => void;
    openRegister: () => void;
    closeRegister: () => void;
    // --- FIM DAS NOVAS PROPRIEDADES ---
}

// Cria o contexto
// ATUALIZADO: Adicionado 'export' (o erro da image_530eea.png)
export const AuthContext = createContext<AuthContextType | null>(null);

// O "provedor" que embrulha a aplicação
export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // --- NOVO ESTADO DOS MODAIS ---
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    // --- FIM DO NOVO ESTADO ---

    // Efeito que roda uma vez: Verifica se há um token no localStorage
    useEffect(() => {
        async function loadUserFromToken() {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                    const response = await getProfile();
                    setUser(response);
                } catch (error) {
                    console.error('Falha ao validar token:', error);
                    localStorage.removeItem('token');
                }
            }
            setLoading(false);
        }
        loadUserFromToken();
    }, []);

    // Função de Login
    const login = async (data: LoginData) => {
        const { token } = await apiLoginUser(data);
        localStorage.setItem('token', token);
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        const profileResponse = await getProfile();
        setUser(profileResponse);
        // FECHA O MODAL APÓS O LOGIN
        closeLogin(); 
    };

    // Função de Registro
    const register = async (data: RegisterData) => {
        await registerUser(data);
        // FECHA O MODAL DE REGISTRO E ABRE O DE LOGIN
        closeRegister();
        openLogin();
    };

    // Função de Logout
    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
        delete api.defaults.headers.common['Authorization'];
        navigate('/');
    };

    // --- NOVAS FUNÇÕES DOS MODAIS ---
    const openLogin = () => setIsLoginModalOpen(true);
    const closeLogin = () => setIsLoginModalOpen(false);
    const openRegister = () => setIsRegisterModalOpen(true);
    const closeRegister = () => setIsRegisterModalOpen(false);
    // --- FIM DAS NOVAS FUNÇÕES ---

    // Memoiza o valor para evitar re-renderizações desnecessárias
    // ATUALIZADO para incluir as novas funções
    const value = useMemo(() => ({
        user,
        setUser,
        isAuthenticated: !!user,
        loading,
        login,
        register,
        logout,
        // Novas props
        isLoginModalOpen,
        isRegisterModalOpen,
        openLogin,
        closeLogin,
        openRegister,
        closeRegister,
    }), [user, loading, isLoginModalOpen, isRegisterModalOpen]);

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