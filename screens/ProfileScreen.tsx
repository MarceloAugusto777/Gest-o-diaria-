import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface ProfileScreenProps {
    userProfile: UserProfile;
    updateUserProfile: (profile: UserProfile) => void;
    notificationTime: string;
    notificationsEnabled: boolean;
    onSettingsChange: (settings: { time: string, enabled: boolean }) => void;
}

const ProfileInput: React.FC<{label: string, id: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, type?: string}> = 
({ label, id, value, onChange, type = "text" }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <input
            id={id}
            name={id}
            type={type}
            value={value}
            onChange={onChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent"
        />
    </div>
);

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ 
    userProfile, updateUserProfile, notificationTime, notificationsEnabled, onSettingsChange 
}) => {
    const [profile, setProfile] = useState<UserProfile>(userProfile);
    const [time, setTime] = useState(notificationTime);
    const [enabled, setEnabled] = useState(notificationsEnabled);
    const [saved, setSaved] = useState(false);
    
    useEffect(() => {
        setProfile(userProfile);
    }, [userProfile]);

    const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setProfile(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSave = () => {
        updateUserProfile(profile);
        onSettingsChange({ time, enabled });
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="p-4 md:p-8">
            <header>
                <h1 className="text-4xl font-bold text-primary">Perfil e Configurações</h1>
                <p className="text-secondary mt-1">Gerencie seus dados, preferências e notificações.</p>
            </header>

             <div className="mt-8 max-w-4xl grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg">
                    <h2 className="text-2xl font-bold text-primary mb-6">Informações Pessoais</h2>
                    <div className="space-y-4">
                        <ProfileInput label="Nome Completo" id="name" value={profile.name} onChange={handleProfileChange} />
                        <ProfileInput label="Email" id="email" type="email" value={profile.email} onChange={handleProfileChange} />
                        <ProfileInput label="Telefone" id="phone" value={profile.phone} onChange={handleProfileChange} />
                        <ProfileInput label="URL da Foto" id="photoUrl" value={profile.photoUrl} onChange={handleProfileChange} />
                    </div>
                </div>

                <div className="lg:col-span-1 flex flex-col gap-8">
                    <div className="bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center">
                        <h2 className="text-xl font-bold text-primary mb-4">Sua Foto</h2>
                        <img src={profile.photoUrl} alt="User" className="w-32 h-32 rounded-full object-cover border-4 border-accent" />
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-lg">
                        <h2 className="text-2xl font-bold text-primary mb-6">Notificações</h2>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <label htmlFor="notifications-enabled" className="font-semibold text-sm text-gray-800">
                                    Lembretes diários
                                </label>
                                <div className="relative inline-block w-10 mr-2 align-middle select-none">
                                    <input type="checkbox" name="notifications-enabled" id="notifications-enabled" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                                    <label htmlFor="notifications-enabled" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"></label>
                                </div>
                                <style>{`.toggle-checkbox:checked { right: 0; border-color: #3498db; } .toggle-checkbox:checked + .toggle-label { background-color: #3498db; }`}</style>
                            </div>

                            {enabled && (
                                <div>
                                    <label htmlFor="notification-time" className="block text-sm font-medium text-gray-700 mb-1">
                                        Horário
                                    </label>
                                    <input id="notification-time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 max-w-4xl flex justify-end items-center gap-4">
                {saved && <p className="text-green-600 font-semibold transition-opacity duration-300">Salvo com sucesso!</p>}
                <button
                    onClick={handleSave}
                    className="px-6 py-3 font-bold text-white transition-all duration-300 rounded-lg bg-accent hover:bg-blue-700 shadow hover:shadow-lg transform hover:-translate-y-0.5"
                >
                    Salvar Alterações
                </button>
            </div>
        </div>
    );
};
