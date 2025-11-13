import React from 'react';
import { Transaction, Goal, CardBill, Salary, AgendaItem, UserProfile } from './types';

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 1, type: 'expense', category: 'Alimentação', description: 'Compras de supermercado', amount: 150.75, date: '2024-07-28' },
  { id: 2, type: 'income', category: 'Salário', description: 'Salário Mensal', amount: 5000, date: '2024-07-25' },
  { id: 3, type: 'expense', category: 'Transporte', description: 'Gasolina', amount: 60.00, date: '2024-07-27' },
  { id: 4, type: 'expense', category: 'Lazer', description: 'Ingressos de cinema', amount: 45.50, date: '2024-07-26' },
  { id: 5, type: 'expense', category: 'Contas', description: 'Conta de eletricidade', amount: 120.00, date: '2024-07-20' },
  { id: 6, type: 'income', category: 'Freelance', description: 'Projeto X', amount: 750.00, date: '2024-07-15' },
];

export const MOCK_GOALS: Goal[] = [
    { id: 1, name: 'Notebook Novo', targetAmount: 2000, currentAmount: 850 },
    { id: 2, name: 'Viagem para o Japão', targetAmount: 7000, currentAmount: 3200 },
    { id: 3, name: 'Fundo de Emergência', targetAmount: 10000, currentAmount: 9500 },
];

export const MOCK_BILLS: CardBill[] = [
    { id: 1, cardName: 'Visa Platinum', amount: 1250.45, dueDate: new Date().toISOString().split('T')[0], status: 'pending' },
];
export const MOCK_SALARIES: Salary[] = [
    { id: 1, source: 'Trabalho Principal', amount: 5000, payDate: new Date().toISOString().split('T')[0], status: 'pending' },
];

export const MOCK_USER_PROFILE: UserProfile = {
    name: 'Alex Doe',
    email: 'alex.doe@example.com',
    phone: '+55 11 98765-4321',
    photoUrl: 'https://i.pravatar.cc/150?u=alexdoe',
};

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const dayAfterTomorrow = new Date(today);
dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 2);


export const MOCK_AGENDA: AgendaItem[] = [
    { id: 1, date: today.toISOString().split('T')[0], time: '08:00', title: 'Treino matinal', description: '30 min de cardio e 15 min de alongamento.', completed: true, isImportant: false },
    { id: 2, date: today.toISOString().split('T')[0], time: '09:00', title: 'Reunião de equipe', description: 'Discutir progresso do projeto e bloqueios.', completed: false, isImportant: true },
    { id: 3, date: today.toISOString().split('T')[0], time: '12:30', title: 'Almoço com a Sarah', completed: false, isImportant: false },
    { id: 4, date: tomorrow.toISOString().split('T')[0], time: '15:00', title: 'Finalizar relatório do projeto', description: 'Finalizar relatório de ganhos do Q3 para submissão.', completed: false, isImportant: true },
    { id: 5, date: dayAfterTomorrow.toISOString().split('T')[0], time: '10:00', title: 'Consulta no dentista', description: 'Check-up anual.', completed: false, isImportant: false },
];

// Icons
export const DashboardIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>
);
export const ChatIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
);
export const TransactionsIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
);
export const AgendaIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
);
export const GoalsIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
);
export const ReportsIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3" y="3v18h18"></path><path d="M18.7 8a6 6 0 0 0-8.4-6.4"></path><path d="M13 10.7a3 3 0 0 0-4.1-3.1"></path></svg>
);
export const ProfileIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
);
export const LogoutIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
);
export const StarIcon = ({ className = 'w-5 h-5', isFilled = false }: { className?: string, isFilled?: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={isFilled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
);
export const CheckIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);