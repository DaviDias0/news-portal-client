// src/pages/ProfilePage.tsx
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { updateProfilePicture } from '../services/api';
import { toast } from 'react-toastify';
import './ProfilePage.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export function ProfilePage() {
  const { user, setUser } = useAuth();
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  if (!user) {
    return <p>Carregando perfil...</p>;
  }

  const avatarUrl = previewUrl
    ? previewUrl
    : user.profileImageUrl
      ? `${API_URL}${user.profileImageUrl}`
      : null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handlePictureUpload = async () => {
    if (!selectedFile) {
      toast.warn('Nenhum ficheiro selecionado.');
      return;
    }
    setIsUploading(true);
    const formData = new FormData();
    formData.append('profileImage', selectedFile); 
    try {
      const updatedUser = await updateProfilePicture(formData);
      setUser(updatedUser); 
      toast.success('Foto de perfil atualizada!');
      setSelectedFile(null);
      setPreviewUrl(null);
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || 'Erro ao enviar imagem.';
      toast.error(errorMsg);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="profile-page-container">
      <aside className="profile-card">
        {avatarUrl ? (
          <img src={avatarUrl} alt="Foto de Perfil" className="profile-avatar-large" />
        ) : (
          <div className="profile-avatar-large">
            {user.name.charAt(0).toUpperCase()}
          </div>
        )}
        <h3>{user.name}</h3>
        <p>{user.email}</p>
        <input 
          type="file" 
          id="profile-picture-upload" 
          accept="image/png, image/jpeg"
          onChange={handleFileChange} 
          disabled={isUploading}
        />
        <label htmlFor="profile-picture-upload" className="upload-label">
          {selectedFile ? 'Trocar Imagem' : 'Escolher Imagem'}
        </label>
        {selectedFile && (
          <button 
            className="save-button" 
            onClick={handlePictureUpload}
            disabled={isUploading}
          >
            {isUploading ? 'Salvando...' : 'Salvar Foto'}
          </button>
        )}
      </aside>
      <section className="profile-details-card">
        <h2>Detalhes da Conta</h2>
        <p>Aqui você poderá editar seu nome e senha no futuro.</p>
      </section>
    </div>
  );
}