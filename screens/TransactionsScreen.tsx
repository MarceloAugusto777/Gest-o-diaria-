import React, { useState } from 'react';
import { Transaction } from '../types';
import { TransactionModal } from '../components/TransactionModal';

interface TransactionsScreenProps {
  transactions: Transaction[];
  addTransaction: (t: Transaction) => void;
  updateTransaction: (t: Transaction) => void;
  deleteTransaction: (id: number) => void;
}

const TransactionRow: React.FC<{ 
    transaction: Transaction; 
    onEdit: (t: Transaction) => void; 
    onDelete: (id: number) => void;
    onCategoryClick: (category: string) => void;
}> = ({ transaction, onEdit, onDelete, onCategoryClick }) => (
    <div className="grid grid-cols-3 md:grid-cols-5 items-center p-4 bg-white hover:bg-gray-50 border-b last:border-b-0 transition-colors duration-200">
        <div className="md:col-span-2">
            <p className="font-semibold text-primary">{transaction.description}</p>
            <button onClick={() => onCategoryClick(transaction.category)} className="text-sm text-secondary hover:text-accent hover:underline cursor-pointer">
                {transaction.category}
            </button>
        </div>
        <div className="hidden md:block text-secondary">{new Date(transaction.date + 'T00:00:00').toLocaleDateString('pt-BR')}</div>
        <div className={`font-bold text-right ${transaction.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
            {transaction.type === 'income' ? '+' : '-'} R$ {transaction.amount.toFixed(2)}
        </div>
        <div className="flex justify-end gap-2 text-sm font-medium">
            <button onClick={() => onEdit(transaction)} className="text-blue-500 hover:underline">Editar</button>
            <button onClick={() => onDelete(transaction.id)} className="text-red-500 hover:underline">Excluir</button>
        </div>
    </div>
);


export const TransactionsScreen: React.FC<TransactionsScreenProps> = ({ transactions, addTransaction, updateTransaction, deleteTransaction }) => {
    const [view, setView] = useState<'all' | 'income' | 'expense'>('all');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [transactionToEdit, setTransactionToEdit] = useState<Transaction | null>(null);
    const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

    const filteredTransactions = transactions.filter(t => {
        const typeMatch = view === 'all' || t.type === view;
        const categoryMatch = categoryFilter === null || t.category === categoryFilter;
        return typeMatch && categoryMatch;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    const handleOpenAddModal = () => {
      setTransactionToEdit(null);
      setIsModalOpen(true);
    };
    
    const handleOpenEditModal = (transaction: Transaction) => {
      setTransactionToEdit(transaction);
      setIsModalOpen(true);
    };
    
    const handleCloseModal = () => {
      setIsModalOpen(false);
      setTransactionToEdit(null);
    };

    const handleSaveTransaction = (transaction: Transaction) => {
      if (transactionToEdit) {
        updateTransaction(transaction);
      } else {
        addTransaction(transaction);
      }
      handleCloseModal();
    };

    const handleCategoryFilter = (category: string) => {
        setCategoryFilter(category);
        setView('expense'); // Typically you filter expenses by category
    };

    const clearCategoryFilter = () => {
        setCategoryFilter(null);
    };

    return (
        <div className="p-4 md:p-8">
            <header className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-4xl font-bold text-primary">Transações</h1>
                    <p className="text-secondary mt-1">Veja e gerencie suas receitas e despesas.</p>
                </div>
                <button onClick={handleOpenAddModal} className="px-6 py-3 font-bold text-white transition-all duration-300 rounded-lg bg-accent hover:bg-blue-700 shadow hover:shadow-lg transform hover:-translate-y-0.5">
                    Adicionar Transação
                </button>
            </header>

            <div className="flex items-center space-x-2 border-b-2 border-gray-200 mb-4">
                <button onClick={() => setView('all')} className={`px-4 py-2 font-semibold transition-colors ${view === 'all' ? 'border-b-2 border-accent text-accent' : 'text-secondary hover:text-primary'}`}>Todas</button>
                <button onClick={() => setView('income')} className={`px-4 py-2 font-semibold transition-colors ${view === 'income' ? 'border-b-2 border-green-500 text-green-500' : 'text-secondary hover:text-green-500'}`}>Receitas</button>
                <button onClick={() => setView('expense')} className={`px-4 py-2 font-semibold transition-colors ${view === 'expense' ? 'border-b-2 border-red-500 text-red-500' : 'text-secondary hover:text-red-500'}`}>Despesas</button>
                 {categoryFilter && (
                    <div className="flex items-center ml-auto bg-gray-200 text-gray-700 rounded-full px-3 py-1 text-sm">
                        <span>Filtrando por: <strong>{categoryFilter}</strong></span>
                        <button onClick={clearCategoryFilter} className="ml-2 font-bold text-red-500 hover:text-red-700">×</button>
                    </div>
                )}
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="grid grid-cols-3 md:grid-cols-5 p-4 bg-gray-50 font-bold text-primary border-b">
                    <div className="md:col-span-2">Descrição</div>
                    <div className="hidden md:block">Data</div>
                    <div className="text-right">Valor</div>
                    <div className="text-right">Ações</div>
                </div>
                <div>
                    {filteredTransactions.length > 0 ? (
                      filteredTransactions.map(t => <TransactionRow key={t.id} transaction={t} onEdit={handleOpenEditModal} onDelete={deleteTransaction} onCategoryClick={handleCategoryFilter} />)
                    ) : (
                      <p className="p-8 text-center text-secondary">Nenhuma transação encontrada para este filtro.</p>
                    )}
                </div>
            </div>
            <TransactionModal 
              isOpen={isModalOpen}
              onClose={handleCloseModal}
              onSave={handleSaveTransaction}
              transactionToEdit={transactionToEdit}
            />
        </div>
    );
};