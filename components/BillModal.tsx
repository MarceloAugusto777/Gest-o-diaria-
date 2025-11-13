import React, { useState, useEffect } from 'react';
import { CardBill } from '../types';

interface BillModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (bill: CardBill) => void;
  billToEdit?: CardBill | null;
}

export const BillModal: React.FC<BillModalProps> = ({ isOpen, onClose, onSave, billToEdit }) => {
  const [bill, setBill] = useState<Omit<CardBill, 'id' | 'status'>>({
    cardName: '',
    amount: 0,
    dueDate: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (billToEdit) {
      setBill(billToEdit);
    } else {
      setBill({
        cardName: '',
        amount: 0,
        dueDate: new Date().toISOString().split('T')[0],
      });
    }
  }, [billToEdit, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBill(prev => ({
      ...prev,
      [name]: name === 'amount' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bill.amount <= 0 || !bill.cardName.trim()) {
      alert('Por favor, preencha todos os campos corretamente.');
      return;
    }
    const finalBill: CardBill = {
      ...bill,
      id: billToEdit?.id || Date.now(),
      status: billToEdit?.status || 'pending',
    };
    onSave(finalBill);
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md m-4">
        <h2 className="text-2xl font-bold text-primary mb-6">{billToEdit ? 'Editar Fatura' : 'Adicionar Fatura'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="cardName" className="block text-sm font-medium text-gray-700">Nome do Cartão</label>
            <input id="cardName" type="text" name="cardName" value={bill.cardName} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
           <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Valor (R$)</label>
            <input id="amount" type="number" name="amount" value={bill.amount} onChange={handleChange} required min="0.01" step="0.01" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
          <div>
            <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700">Data de Vencimento</label>
            <input id="dueDate" type="date" name="dueDate" value={bill.dueDate} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent" />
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
