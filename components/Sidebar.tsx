
import React from 'react';
import { Page } from '../types';
import {
  DashboardIcon,
  ChatIcon,
  TransactionsIcon,
  AgendaIcon,
  GoalsIcon,
  ReportsIcon,
  ProfileIcon,
  LogoutIcon,
} from '../constants';

interface SidebarProps {
  currentPage: Page;
  setPage: (page: Page) => void;
  logout: () => void;
  isSidebarOpen: boolean;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-left transition-colors duration-200 rounded-lg ${
      isActive
        ? 'bg-accent text-white shadow-lg'
        : 'text-gray-200 hover:bg-primary/80 hover:text-white'
    }`}
  >
    {icon}
    <span className="ml-4 font-semibold">{label}</span>
  </button>
);

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, setPage, logout, isSidebarOpen }) => {
    const navItems: { page: Page; label: string; icon: React.ReactNode }[] = [
        { page: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
        { page: 'chat', label: 'AI Chat', icon: <ChatIcon /> },
        { page: 'transactions', label: 'Transações', icon: <TransactionsIcon /> },
        { page: 'agenda', label: 'Agenda', icon: <AgendaIcon /> },
        { page: 'goals', label: 'Metas', icon: <GoalsIcon /> },
        { page: 'reports', label: 'Relatórios', icon: <ReportsIcon /> },
    ];
    
  return (
    <aside className={`fixed top-0 left-0 z-40 h-screen bg-primary text-white flex flex-col transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full'} md:relative md:w-64 md:translate-x-0`}>
      <div className="flex items-center justify-center h-20 border-b border-white/10">
        <h1 className="text-2xl font-bold tracking-wider">Nylus 1.0</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <NavItem
            key={item.page}
            icon={item.icon}
            label={item.label}
            isActive={currentPage === item.page}
            onClick={() => setPage(item.page)}
          />
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <NavItem
            icon={<ProfileIcon/>}
            label="Perfil"
            isActive={currentPage === 'profile'}
            onClick={() => setPage('profile')}
        />
        <NavItem
            icon={<LogoutIcon/>}
            label="Sair"
            isActive={false}
            onClick={logout}
        />
      </div>
    </aside>
  );
};
