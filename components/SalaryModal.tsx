import React, { useState, useEffect } from 'react';
import { Salary } from '../types';

interface SalaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (salary: Salary) => void;
  salaryToEdit?: Salary | null;
}

export const SalaryModal: React.FC<SalaryModalProps> = ({ isOpen, onClose, onSave, salaryToEdit }) => {
  const [salary, setSalary] = useState<Omit<Salary, 'id' | 'status'>>({
    source: '',
    amount: 0,
    payDate: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (salaryToEdit) {
      setSalary(salaryToEdit);
    } else {
      setSalary({
        source: '',
        amount: 0,
        payDate: new Date().toISOString().split('T')[0],
      });
    }
  }, [salaryToEdit, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSalary(prev => ({
      ...prev,
      [name]: name === 'amount' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (salary.amount <= 0 || !salary.source.trim()) {
      alert('Por favor, preencha todos os campos corretamente.');
      return;
    }
    const finalSalary: Salary = {
      ...salary,
      id: salaryToEdit?.id || Date.now(),
      status: salaryToEdit?.status || 'pending',
    };
    onSave(finalSalary);
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md m-4">
        <h2 className="text-2xl font-bold text-primary mb-6">{salaryToEdit ? 'Editar Salário' : 'Adicionar Salário'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="source" className="block text-sm font-medium text-gray-700">Fonte do Salário</label>
            <input id="source" type="text" name="source" value={salary.source} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
           <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Valor (R$)</label>
            <input id="amount" type="number" name="amount" value={salary.amount} onChange={handleChange} required min="0.01" step="0.01" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
          <div>
            <label htmlFor="payDate" className="block text-sm font-medium text-gray-700">Data de Recebimento</label>
            <input id="payDate" type="date" name="payDate" value={salary.payDate} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent" />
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