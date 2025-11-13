import React from 'react';
import { CardBill, Salary } from '../types';

type ConfirmationItem = { type: 'bill'; item: CardBill } | { type: 'salary'; item: Salary };

interface FinancialConfirmationModalProps {
  item: ConfirmationItem;
  onConfirm: (confirmed: boolean) => void;
}

export const FinancialConfirmationModal: React.FC<FinancialConfirmationModalProps> = ({ item, onConfirm }) => {
  const isBill = item.type === 'bill';
  const title = isBill ? 'Confirmar Pagamento de Fatura' : 'Confirmar Recebimento de Salário';
  const details = isBill ? `${item.item.cardName} - R$ ${item.item.amount.toLocaleString('pt-BR')}` : `${item.item.source} - R$ ${item.item.amount.toLocaleString('pt-BR')}`;
  const question = isBill ? 'Você já realizou o pagamento desta fatura?' : 'Você já recebeu este salário?';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md m-4 text-center transform transition-all animate-fade-in-scale">
        <style>{`
          @keyframes fade-in-scale {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          .animate-fade-in-scale { animation: fade-in-scale 0.3s forwards ease-out; }
        `}</style>
        <div className={`mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center ${isBill ? 'bg-red-100' : 'bg-green-100'}`}>
           <svg className={`w-8 h-8 ${isBill ? 'text-red-500' : 'text-green-500'}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 10v-1m0 0a2 2 0 100-4 2 2 0 000 4zm0 0a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-primary mb-2">{title}</h2>
        <p className="text-secondary mb-1">{details}</p>
        <p className="text-lg text-gray-800 mb-6">{question}</p>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => onConfirm(false)}
            className="px-8 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition-colors w-full"
          >
            Ainda não
          </button>
          <button
            onClick={() => onConfirm(true)}
            className={`px-8 py-3 text-white font-semibold rounded-lg transition-colors w-full ${isBill ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'}`}
          >
            Sim, confirmo!
          </button>
        </div>
      </div>
    </div>
  );
};
