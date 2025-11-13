import React, { useState, useMemo } from 'react';
import { AgendaItem } from '../types';
import { AgendaModal } from '../components/AgendaModal';
import { StarIcon } from '../constants';

interface AgendaScreenProps {
    agendaItems: AgendaItem[];
    addAgendaItem: (item: AgendaItem) => void;
    updateAgendaItem: (item: AgendaItem) => void;
    deleteAgendaItem: (id: number) => void;
}

const AgendaItemRow: React.FC<{ 
    item: AgendaItem; 
    onToggle: (id: number) => void;
    onEdit: (item: AgendaItem) => void;
    onDelete: (id: number) => void;
}> = ({ item, onToggle, onEdit, onDelete }) => (
    <div className={`flex items-start p-4 rounded-lg transition-all ${item.completed ? 'bg-green-50' : 'bg-gray-50'}`}>
        <div className="mr-4 text-accent font-bold text-lg">{item.time}</div>
        <div className="flex-1">
            <div className="flex items-center gap-2">
                {item.isImportant && <StarIcon className="w-5 h-5 text-yellow-500" isFilled={true} />}
                <p className={`font-semibold ${item.completed ? 'line-through text-gray-500' : 'text-primary'}`}>{item.title}</p>
            </div>
            {item.description && <p className={`text-sm mt-1 ${item.completed ? 'line-through text-gray-400' : 'text-secondary'}`}>{item.description}</p>}
             <div className="flex gap-4 mt-2">
                <button onClick={() => onEdit(item)} className="text-xs font-semibold text-blue-500 hover:underline">EDITAR</button>
                <button onClick={() => onDelete(item.id)} className="text-xs font-semibold text-red-500 hover:underline">EXCLUIR</button>
            </div>
        </div>
        <button
            onClick={() => onToggle(item.id)}
            aria-label={`Marcar ${item.title} como ${item.completed ? 'incompleta' : 'completa'}`}
            className={`ml-4 mt-1 flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${item.completed ? 'bg-green-500 border-green-500 hover:bg-green-600' : 'border-gray-300 hover:border-accent'}`}
        >
            {item.completed && <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
        </button>
    </div>
);

export const AgendaScreen: React.FC<AgendaScreenProps> = ({ agendaItems, addAgendaItem, updateAgendaItem, deleteAgendaItem }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [itemToEdit, setItemToEdit] = useState<AgendaItem | null>(null);

    const toggleItemCompletion = (id: number) => {
        const item = agendaItems.find(i => i.id === id);
        if (item) {
            updateAgendaItem({ ...item, completed: !item.completed });
        }
    };
    
    const handleOpenAddModal = () => {
        setItemToEdit(null);
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (item: AgendaItem) => {
        setItemToEdit(item);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setItemToEdit(null);
    };

    const handleSaveItem = (item: AgendaItem) => {
        if (itemToEdit) {
            updateAgendaItem(item);
        } else {
            addAgendaItem(item);
        }
        handleCloseModal();
    };
    
    const sortedItems = useMemo(() => 
        [...agendaItems].sort((a,b) => {
            const dateComparison = a.date.localeCompare(b.date);
            if(dateComparison !== 0) return dateComparison;
            // Strict time-based sorting, regardless of importance
            return a.time.localeCompare(b.time);
        }), 
    [agendaItems]);

    // Group items by date for rendering
    const groupedItems = useMemo(() => {
        const acc: Record<string, AgendaItem[]> = {};
        for (const item of sortedItems) {
            const dateKey = item.date;
            if (!acc[dateKey]) {
                acc[dateKey] = [];
            }
            acc[dateKey].push(item);
        }
        return acc;
    }, [sortedItems]);
    
    const today = new Date().toISOString().split('T')[0];

    const formatDate = (dateString: string) => {
        const date = new Date(dateString + 'T00:00:00');
        if (dateString === today) {
            return 'Hoje';
        }
        return new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(date);
    };


    return (
        <div className="p-4 md:p-8">
            <header className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-4xl font-bold text-primary">Agenda</h1>
                    <p className="text-secondary mt-1">Planeje e acompanhe sua rotina diária.</p>
                </div>
                 <button onClick={handleOpenAddModal} className="px-6 py-3 font-bold text-white transition-all duration-300 rounded-lg bg-accent hover:bg-blue-700 shadow hover:shadow-lg transform hover:-translate-y-0.5">
                    Adicionar Tarefa
                </button>
            </header>

            <div className="bg-white rounded-2xl shadow-lg p-6">
                {Object.keys(groupedItems).length > 0 ? Object.entries(groupedItems).map(([date, items]) => (
                    <section key={date} className="mb-8 last:mb-0">
                         <h2 className="text-2xl font-bold text-primary mb-4 pb-2 border-b-2 border-gray-100">{formatDate(date)}</h2>
                         <div className="space-y-4">
                            {/* Re-sort within the day to ensure important items are on top visually, while maintaining chronological order for non-important items */}
                            {/* FIX: Create a shallow copy of the array before sorting to avoid mutating during render and to fix type inference issue. */}
                            {[...items]
                                .sort((a, b) => {
                                    if (a.isImportant && !b.isImportant) return -1;
                                    if (!a.isImportant && b.isImportant) return 1;
                                    return 0; // The primary sort is already by time
                                })
                                .map(item => (
                                <AgendaItemRow 
                                    key={item.id}
                                    item={item}
                                    onToggle={toggleItemCompletion}
                                    onEdit={handleOpenEditModal}
                                    onDelete={deleteAgendaItem}
                                />
                            ))}
                         </div>
                    </section>
                )) : <p className="text-center text-secondary py-8">Nenhuma tarefa na sua agenda. Adicione uma para começar!</p>}
            </div>

            <AgendaModal 
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSave={handleSaveItem}
                itemToEdit={itemToEdit}
            />
        </div>
    );
};
