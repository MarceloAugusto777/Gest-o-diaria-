export type Page = 'dashboard' | 'chat' | 'transactions' | 'agenda' | 'goals' | 'reports' | 'profile';

export interface Transaction {
  id: number;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  date: string;
}

export interface Goal {
    id: number;
    name: string;
    targetAmount: number;
    currentAmount: number;
}

export interface CardBill {
    id: number;
    cardName: string;
    amount: number;
    dueDate: string;
    status: 'pending' | 'paid';
}

export interface Salary {
    id: number;
    source: string;
    amount: number;
    payDate: string;
    status: 'pending' | 'received';
}

export interface AgendaItem {
    id: number;
    date: string;
    time: string;
    title: string;
    description?: string;
    completed: boolean;
    isImportant?: boolean;
}

export interface UserProfile {
    name: string;
    email: string;
    phone: string;
    photoUrl: string;
}