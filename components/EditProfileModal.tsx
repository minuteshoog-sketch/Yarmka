
import React, { useState } from 'react';
import type { User } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { CloseIcon } from './icons/CloseIcon';
import { EditIcon } from './icons/EditIcon';

interface EditProfileModalProps {
  user: User;
  onClose: () => void;
  onSave: (updatedUser: User) => void;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({ user, onClose, onSave }) => {
  const { t } = useLanguage();
  const [editedUsername, setEditedUsername] = useState(user.minecraftUsername);
  const [editedAvatar, setEditedAvatar] = useState(user.avatar);
  const [editedPlatform, setEditedPlatform] = useState(user.platform);
  const [editedDiscord, setEditedDiscord] = useState(user.discordUsername || '');
  const [editedCountry, setEditedCountry] = useState(user.country || '');
  const [editedBio, setEditedBio] = useState(user.bio || '');

  const handleSaveChanges = () => {
    onSave({
      ...user,
      minecraftUsername: editedUsername,
      avatar: editedAvatar,
      platform: editedPlatform,
      discordUsername: editedDiscord,
      country: editedCountry,
      bio: editedBio,
    });
  };

  const handleAvatarChange = () => {
    const newSeed = Math.random().toString(36).substring(7);
    setEditedAvatar(`https://picsum.photos/seed/${newSeed}/100/100`);
  };

  const InputField: React.FC<{ id: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }> = ({ id, label, value, onChange }) => (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-brand-light/80 mb-1">{label}</label>
      <input
        type="text"
        id={id}
        value={value}
        onChange={onChange}
        className="w-full bg-brand-dark/50 border-2 border-white/20 rounded-lg px-3 py-2 text-brand-light focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition-all"
      />
    </div>
  );
  
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in"
      aria-labelledby="edit-profile-modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div className="fixed inset-0" aria-hidden="true" onClick={onClose}></div>

      <div className="relative bg-brand-glass border border-white/10 rounded-2xl shadow-xl w-full max-w-lg m-4 p-8 text-brand-light">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-brand-light/50 hover:text-brand-light transition-colors"
          aria-label="Close"
        >
          <CloseIcon className="w-6 h-6" />
        </button>

        <h3 className="text-2xl font-orbitron font-semibold text-center mb-6" id="edit-profile-modal-title">
          {t('editProfile')}
        </h3>

        <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
          <div className="flex flex-col items-center gap-4">
            <div className="relative group">
              <img
                src={editedAvatar}
                alt="User Avatar"
                className="w-24 h-24 rounded-full border-2 border-brand-cyan shadow-cyan-glow"
              />
              <button
                onClick={handleAvatarChange}
                className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                title={t('changeAvatar')}
              >
                <EditIcon className="w-8 h-8 text-white" />
              </button>
            </div>
          </div>
          
          <InputField id="username" label={t('username')} value={editedUsername} onChange={(e) => setEditedUsername(e.target.value)} />
          <InputField id="discord" label={t('discordUsername')} value={editedDiscord} onChange={(e) => setEditedDiscord(e.target.value)} />
          <InputField id="country" label={t('country')} value={editedCountry} onChange={(e) => setEditedCountry(e.target.value)} />

          <div>
            <label htmlFor="bio" className="block text-sm font-medium text-brand-light/80 mb-1">{t('bio')}</label>
            <textarea
              id="bio"
              value={editedBio}
              onChange={(e) => setEditedBio(e.target.value)}
              rows={3}
              className="w-full bg-brand-dark/50 border-2 border-white/20 rounded-lg px-3 py-2 text-brand-light focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition-all"
            />
          </div>

          <div>
            <p className="block text-sm font-medium text-brand-light/80 mb-2">{t('primaryPlatform')}</p>
            <div className="flex justify-start gap-2">
              <button
                onClick={() => setEditedPlatform('PC')}
                className={`px-4 py-2 text-sm rounded-full font-semibold transition-all duration-300 ${editedPlatform === 'PC' ? 'bg-brand-cyan text-brand-dark shadow-cyan-glow' : 'bg-black/20 text-brand-light/70 hover:bg-black/40'}`}
              >
                {t('platformPC')}
              </button>
              <button
                onClick={() => setEditedPlatform('Mobile')}
                className={`px-4 py-2 text-sm rounded-full font-semibold transition-all duration-300 ${editedPlatform === 'Mobile' ? 'bg-brand-cyan text-brand-dark shadow-cyan-glow' : 'bg-black/20 text-brand-light/70 hover:bg-black/40'}`}
              >
                {t('platformMobile')}
              </button>
            </div>
          </div>
        </div>  
        <div className="flex justify-end gap-4 pt-6 mt-6 border-t border-white/10">
            <button
              onClick={onClose}
              className="bg-black/30 hover:bg-black/50 text-brand-light font-bold py-2 px-6 rounded-lg transition-colors"
            >
              {t('cancel')}
            </button>
            <button
              onClick={handleSaveChanges}
              className="bg-brand-emerald hover:opacity-90 text-white font-bold py-2 px-6 rounded-lg transition-opacity"
            >
              {t('saveChanges')}
            </button>
          </div>
      </div>
      <style>{`
        @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
            animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default EditProfileModal;