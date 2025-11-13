import React, { useState, useRef, useEffect } from 'react';
import { parseTransactionFromText } from '../services/geminiService';
import { Transaction, AgendaItem } from '../types';

interface Message {
    sender: 'user' | 'ai' | 'system';
    text: string;
    data?: Partial<Transaction>;
}

export const ChatScreen: React.FC<{ addTransaction: (t: Transaction) => void; agendaItems: AgendaItem[] }> = ({ addTransaction, agendaItems }) => {
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'ai', text: "Olá! Como posso ajudar? Posso registrar uma transação financeira ou te lembrar dos seus compromissos de hoje. Por exemplo: 'Gastei R$50 em almoço' ou 'quais minhas tarefas para hoje?'." }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<null | HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: Message = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        const userInput = input;
        setInput('');

        const lowerCaseInput = userInput.toLowerCase();
        if (lowerCaseInput.includes('agenda') || lowerCaseInput.includes('compromisso') || lowerCaseInput.includes('tarefa')) {
            const today = new Date().toISOString().split('T')[0];
            const todaysItems = agendaItems
                .filter(item => item.date === today)
                .sort((a, b) => a.time.localeCompare(b.time));

            let agendaText = '';
            if (todaysItems.length > 0) {
                agendaText = "Claro! Aqui estão seus compromissos para hoje:\n" + todaysItems.map(item => `• ${item.time} - ${item.title}${item.completed ? ' (Concluído)' : ''}`).join('\n');
            } else {
                agendaText = "Você não tem nenhum compromisso na sua agenda para hoje! Que tal adicionar um?";
            }
            setMessages(prev => [...prev, { sender: 'ai', text: agendaText }]);
            return;
        }

        setIsLoading(true);
        const result = await parseTransactionFromText(userInput);
        setIsLoading(false);

        if ('error' in result) {
            setMessages(prev => [...prev, { sender: 'ai', text: result.error! }]);
        } else {
            const aiMessage: Message = {
                sender: 'ai',
                text: `Entendi! Registrei o seguinte para você:\n • Tipo: ${result.type === 'income' ? 'Receita' : 'Despesa'}\n • Valor: R$ ${result.amount}\n • Categoria: ${result.category}\n • Descrição: ${result.description}\n\nEstá correto?`,
                data: result
            };
            setMessages(prev => [...prev, aiMessage]);
        }
    };

    const handleConfirm = (transactionData: Partial<Transaction>) => {
        const newTransaction: Transaction = {
            id: Date.now(),
            ...transactionData
        } as Transaction;

        addTransaction(newTransaction);
        setMessages(prev => [...prev, { sender: 'system', text: 'Transação adicionada com sucesso!' }]);
    };

    return (
        <div className="p-4 md:p-8 flex flex-col h-full">
            <header>
                <h1 className="text-4xl font-bold text-primary">AI Chat</h1>
                <p className="text-secondary mt-1">Adicione transações e consulte sua agenda conversando com a IA.</p>
            </header>
            <div className="flex-1 mt-6 bg-white rounded-2xl shadow-lg flex flex-col overflow-hidden">
                <div className="flex-1 p-6 space-y-4 overflow-y-auto">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-lg p-4 rounded-2xl text-white ${
                                msg.sender === 'user' ? 'bg-accent rounded-br-none' : 
                                msg.sender === 'ai' ? 'bg-primary rounded-bl-none' :
                                'bg-green-500 w-full text-center'
                            }`}>
                                {msg.text.split('\n').map((line, i) => <p key={i}>{line}</p>)}
                                {msg.data && (
                                    <div className="mt-4 flex gap-2">
                                        <button onClick={() => handleConfirm(msg.data!)} className="px-3 py-1 bg-green-500 rounded-lg hover:bg-green-600 text-sm font-semibold">Confirmar</button>
                                        <button onClick={() => setMessages(prev => [...prev, {sender: 'system', text: 'Transação cancelada.'}])} className="px-3 py-1 bg-red-500 rounded-lg hover:bg-red-600 text-sm font-semibold">Cancelar</button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                         <div className="flex justify-start">
                            <div className="max-w-lg p-4 rounded-2xl bg-primary rounded-bl-none text-white animate-pulse">
                                Pensando...
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
                <div className="p-4 bg-gray-100 border-t">
                    <div className="flex items-center gap-4">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Digite aqui..."
                            className="flex-1 w-full px-4 py-3 text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                            disabled={isLoading}
                        />
                        <button onClick={handleSend} disabled={isLoading} className="px-6 py-3 font-bold text-white transition-all duration-300 rounded-lg bg-accent hover:bg-blue-700 disabled:bg-gray-400">
                            Enviar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};