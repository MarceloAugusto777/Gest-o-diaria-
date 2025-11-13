import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { MOCK_GOALS } from '../constants';
import { Goal, Page, Transaction, CardBill, Salary } from '../types';
import { CheckIcon } from '../constants';

const StatCard: React.FC<{ title: string; value: string; onClick?: () => void, colorClass: string }> = ({ title, value, onClick, colorClass }) => (
    <div onClick={onClick} className={`p-6 rounded-2xl shadow-lg transition-transform transform hover:scale-105 cursor-pointer ${colorClass}`}>
        <h3 className="text-lg font-semibold text-white/80">{title}</h3>
        <p className="text-4xl font-bold text-white mt-2">{value}</p>
    </div>
);

const GoalProgress: React.FC<{ goal: Goal; onClick: () => void }> = ({ goal, onClick }) => {
    const progress = (goal.currentAmount / goal.targetAmount) * 100;
    return (
        <div onClick={onClick} className="p-4 bg-white rounded-lg shadow cursor-pointer hover:shadow-xl transition-shadow">
            <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-primary">{goal.name}</span>
                <span className="text-sm font-bold text-accent">{progress.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
                <div className="bg-green-500 h-4 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="text-right text-sm text-secondary mt-1">
                R$ {goal.currentAmount.toLocaleString('pt-BR')} / R$ {goal.targetAmount.toLocaleString('pt-BR')}
            </p>
        </div>
    );
};


export const DashboardScreen: React.FC<{ 
    setPage: (page: Page) => void; 
    transactions: Transaction[];
    bills: CardBill[];
    salaries: Salary[];
    onAddBill: () => void;
    onAddSalary: () => void;
}> = ({ setPage, transactions, bills, salaries, onAddBill, onAddSalary }) => {
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const balance = totalIncome - totalExpense;

    const expenseData = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => {
            if (!acc[t.category]) {
                acc[t.category] = 0;
            }
            acc[t.category] += t.amount;
            return acc;
        }, {} as Record<string, number>);

    const chartData = Object.keys(expenseData).map(key => ({ name: key, value: expenseData[key] }));
    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF'];

    return (
        <div className="p-4 md:p-8 space-y-8">
            <header>
                <h1 className="text-4xl font-bold text-primary">Dashboard</h1>
                <p className="text-secondary mt-1">Bem-vindo(a) de volta! Aqui está seu resumo financeiro.</p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Receitas do Mês" value={`R$ ${totalIncome.toLocaleString('pt-BR')}`} onClick={() => setPage('transactions')} colorClass="bg-gradient-to-br from-green-500 to-green-400" />
                <StatCard title="Despesas do Mês" value={`R$ ${totalExpense.toLocaleString('pt-BR')}`} onClick={() => setPage('transactions')} colorClass="bg-gradient-to-br from-red-500 to-red-400" />
                <StatCard title="Saldo Atual" value={`R$ ${balance.toLocaleString('pt-BR')}`} onClick={() => setPage('reports')} colorClass="bg-gradient-to-br from-blue-600 to-accent" />
            </section>
            
            <section className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="lg:col-span-3 bg-white p-6 rounded-2xl shadow-lg">
                     <h2 className="text-2xl font-bold text-primary mb-4">Visão Geral de Despesas</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chartData}>
                            <XAxis dataKey="name" stroke="#94938f" />
                            <YAxis stroke="#94938f" />
                            <Tooltip wrapperClassName="rounded-md border-gray-200 shadow-sm" formatter={(value: number) => `R$ ${value.toLocaleString('pt-BR')}`} />
                            <Legend />
                            <Bar dataKey="value" fill="#243466" name="Despesas" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg">
                    <h2 className="text-2xl font-bold text-primary mb-4">Categorias de Gastos</h2>
                     <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                                {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip formatter={(value: number) => `R$ ${value.toLocaleString('pt-BR')}`} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </section>

             <section>
                <h2 className="text-2xl font-bold text-primary mb-4">Metas de Economia</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {MOCK_GOALS.map(goal => <GoalProgress key={goal.id} goal={goal} onClick={() => setPage('goals')} />)}
                </div>
            </section>

             <section>
                 <h2 className="text-2xl font-bold text-primary mb-4">Previsibilidade Financeira</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="bg-white p-6 rounded-2xl shadow-lg">
                         <h3 className="font-bold text-lg mb-4 text-red-500">Próximas Faturas</h3>
                         <div className="space-y-3">
                         {bills.map(bill => (
                             <div key={bill.id} className="flex justify-between items-center">
                                 <div>
                                     <span>{bill.cardName}</span>
                                     <p className="text-sm text-secondary">Vence em: {new Date(bill.dueDate  + 'T00:00:00').toLocaleDateString('pt-BR')}</p>
                                 </div>
                                 <span className="font-semibold">R$ {bill.amount.toLocaleString('pt-BR')}</span>
                                  {bill.status === 'paid' ? 
                                    <span className="text-xs font-bold text-green-500 bg-green-100 px-2 py-1 rounded-full flex items-center gap-1"><CheckIcon className="w-4 h-4" /> PAGO</span> : 
                                    <span className="text-xs font-bold text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full">PENDENTE</span>}
                             </div>
                         ))}
                         </div>
                         <button onClick={onAddBill} className="mt-4 w-full text-center py-2 bg-red-100 text-red-600 font-semibold rounded-lg hover:bg-red-200 transition">Adicionar Fatura</button>
                     </div>
                     <div className="bg-white p-6 rounded-2xl shadow-lg">
                         <h3 className="font-bold text-lg mb-4 text-green-500">Próximos Salários</h3>
                         <div className="space-y-3">
                         {salaries.map(salary => (
                             <div key={salary.id} className="flex justify-between items-center">
                                 <div>
                                     <span>{salary.source}</span>
                                     <p className="text-sm text-secondary">Recebimento em: {new Date(salary.payDate  + 'T00:00:00').toLocaleDateString('pt-BR')}</p>
                                 </div>
                                 <span className="font-semibold">R$ {salary.amount.toLocaleString('pt-BR')}</span>
                                 {salary.status === 'received' ? 
                                    <span className="text-xs font-bold text-green-500 bg-green-100 px-2 py-1 rounded-full flex items-center gap-1"><CheckIcon className="w-4 h-4" /> RECEBIDO</span> : 
                                    <span className="text-xs font-bold text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full">PENDENTE</span>}
                             </div>
                         ))}
                         </div>
                          <button onClick={onAddSalary} className="mt-4 w-full text-center py-2 bg-green-100 text-green-600 font-semibold rounded-lg hover:bg-green-200 transition">Adicionar Salário</button>
                     </div>
                 </div>
             </section>
        </div>
    );
};