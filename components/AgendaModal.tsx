import React, { useState, useEffect } from 'react';
import { AgendaItem } from '../types';

interface AgendaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: AgendaItem) => void;
  itemToEdit?: AgendaItem | null;
}

export const AgendaModal: React.FC<AgendaModalProps> = ({ isOpen, onClose, onSave, itemToEdit }) => {
  const [item, setItem] = useState<Omit<AgendaItem, 'id' | 'completed'>>({
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0,5),
    title: '',
    description: '',
    isImportant: false,
  });

  useEffect(() => {
    if (itemToEdit) {
      setItem({
        date: itemToEdit.date,
        time: itemToEdit.time,
        title: itemToEdit.title,
        description: itemToEdit.description || '',
        isImportant: itemToEdit.isImportant || false,
      });
    } else {
      // Reset form for new item
      setItem({
        date: new Date().toISOString().split('T')[0],
        time: new Date().toTimeString().slice(0,5),
        title: '',
        description: '',
        isImportant: false,
      });
    }
  }, [itemToEdit, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (e.target.type === 'checkbox') {
        const { checked } = e.target as HTMLInputElement;
        setItem(prev => ({ ...prev, [name]: checked }));
    } else {
        setItem(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item.title.trim() || !item.date.trim() || !item.time.trim()) {
      alert('Por favor, preencha a data, horário e título.');
      return;
    }
    const finalItem: AgendaItem = {
      ...item,
      id: itemToEdit?.id || Date.now(),
      completed: itemToEdit?.completed || false,
    };
    onSave(finalItem);
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center transition-opacity duration-300" aria-modal="true" role="dialog">
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 w-full max-w-md m-4 transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale">
        <style>{`
          @keyframes fade-in-scale {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          .animate-fade-in-scale { animation: fade-in-scale 0.3s forwards; }
        `}</style>
        <h2 className="text-2xl font-bold text-primary mb-6">{itemToEdit ? 'Editar Tarefa' : 'Adicionar Tarefa'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Título</label>
            <input id="title" type="text" name="title" value={item.title} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
          <div className="flex items-center">
            <input
                id="isImportant"
                name="isImportant"
                type="checkbox"
                checked={item.isImportant}
                onChange={handleChange}
                className="h-4 w-4 text-accent border-gray-300 rounded focus:ring-accent"
            />
            <label htmlFor="isImportant" className="ml-2 block text-sm font-medium text-gray-900">
                Marcar como importante
            </label>
          </div>
           <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">Data</label>
              <input id="date" type="date" name="date" value={item.date} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            </div>
            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-700">Horário</label>
              <input id="time" type="time" name="time" value={item.time} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            </div>
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Descrição (Opcional)</label>
            <textarea id="description" name="description" value={item.description} onChange={handleChange} rows={3} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
          <div className="flex justify-end gap-4 pt-4">
            <button type="button" onClick={onClose} className="px-5 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition-colors">Cancelar</button>
            <button type="submit" className="px-5 py-2 bg-accent text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  );
};