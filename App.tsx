import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Toast } from './components/Toast';
import { LoginScreen } from './screens/LoginScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { ChatScreen } from './screens/ChatScreen';
import { TransactionsScreen } from './screens/TransactionsScreen';
import { AgendaScreen } from './screens/AgendaScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { Page, Transaction, AgendaItem, UserProfile, CardBill, Salary } from './types';
import { MOCK_TRANSACTIONS, MOCK_AGENDA, MOCK_USER_PROFILE, MOCK_BILLS, MOCK_SALARIES } from './constants';
import { BillModal } from './components/BillModal';
import { SalaryModal } from './components/SalaryModal';
import { FinancialConfirmationModal } from './components/FinancialConfirmationModal';

type ConfirmationQueueItem = { type: 'bill'; item: CardBill } | { type: 'salary'; item: Salary };


const MainContent: React.FC<{
  page: Page;
  setPage: (page: Page) => void;
  // Transactions
  transactions: Transaction[];
  addTransaction: (t: Transaction) => void;
  updateTransaction: (t: Transaction) => void;
  deleteTransaction: (id: number) => void;
  // Agenda
  agendaItems: AgendaItem[];
  addAgendaItem: (item: AgendaItem) => void;
  updateAgendaItem: (item: AgendaItem) => void;
  deleteAgendaItem: (id: number) => void;
  // Profile & Settings
  userProfile: UserProfile;
  updateUserProfile: (profile: UserProfile) => void;
  notificationsEnabled: boolean;
  notificationTime: string;
  onSettingsChange: (settings: { time: string, enabled: boolean }) => void;
  // Financial
  bills: CardBill[];
  salaries: Salary[];
  onAddBill: () => void;
  onAddSalary: () => void;
}> = (props) => {
  switch (props.page) {
    case 'dashboard':
      return <DashboardScreen 
        setPage={props.setPage} 
        transactions={props.transactions} 
        bills={props.bills} 
        salaries={props.salaries} 
        onAddBill={props.onAddBill}
        onAddSalary={props.onAddSalary}
      />;
    case 'chat':
      return <ChatScreen addTransaction={props.addTransaction} agendaItems={props.agendaItems} />;
    case 'transactions':
      return <TransactionsScreen 
                transactions={props.transactions} 
                addTransaction={props.addTransaction}
                updateTransaction={props.updateTransaction}
                deleteTransaction={props.deleteTransaction}
             />;
    case 'agenda':
        return <AgendaScreen 
                agendaItems={props.agendaItems}
                addAgendaItem={props.addAgendaItem}
                updateAgendaItem={props.updateAgendaItem}
                deleteAgendaItem={props.deleteAgendaItem}
               />;
    case 'goals':
      return <div className="p-8"><h1 className="text-4xl font-bold text-primary">Metas</h1><p className="text-secondary mt-4">Tela de Metas em construção.</p></div>;
    case 'reports':
      return <div className="p-8"><h1 className="text-4xl font-bold text-primary">Relatórios</h1><p className="text-secondary mt-4">Tela de Relatórios em construção.</p></div>;
    case 'profile':
      return <ProfileScreen 
                userProfile={props.userProfile}
                updateUserProfile={props.updateUserProfile}
                notificationsEnabled={props.notificationsEnabled}
                notificationTime={props.notificationTime}
                onSettingsChange={props.onSettingsChange}
             />;
    default:
      return <DashboardScreen setPage={props.setPage} transactions={props.transactions} bills={props.bills} salaries={props.salaries} onAddBill={props.onAddBill} onAddSalary={props.onAddSalary} />;
  }
};

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState<boolean>(false);
  
  // States
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [agendaItems, setAgendaItems] = useState<AgendaItem[]>(MOCK_AGENDA);
  const [userProfile, setUserProfile] = useState<UserProfile>(MOCK_USER_PROFILE);
  const [bills, setBills] = useState<CardBill[]>(MOCK_BILLS);
  const [salaries, setSalaries] = useState<Salary[]>(MOCK_SALARIES);
  
  // Modals and Toasts
  const [toastData, setToastData] = useState<{message: string, onUndo?: () => void} | null>(null);
  const [undoTimeout, setUndoTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);
  const [isBillModalOpen, setBillModalOpen] = useState(false);
  const [isSalaryModalOpen, setSalaryModalOpen] = useState(false);
  const [confirmationQueue, setConfirmationQueue] = useState<ConfirmationQueueItem[]>([]);
  
  // Notification State
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [notificationTime, setNotificationTime] = useState('08:00');

  // Transaction CRUD
  const addTransaction = (newTransaction: Transaction) => {
      const transactionWithId = { ...newTransaction, id: newTransaction.id || Date.now() };
      setTransactions(prev => [transactionWithId, ...prev]);
  };
  const updateTransaction = (updatedTransaction: Transaction) => {
    setTransactions(prev => prev.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
  };
  const deleteTransaction = (id: number) => {
    const transactionToDelete = transactions.find(t => t.id === id);
    if (!transactionToDelete) return;
    if (undoTimeout) clearTimeout(undoTimeout);
    setTransactions(prev => prev.filter(t => t.id !== id));
    const handleUndo = () => setTransactions(prev => [...prev, transactionToDelete].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    setToastData({message: "Transação excluída.", onUndo: handleUndo});
    const timeout = setTimeout(() => setToastData(null), 5000);
    setUndoTimeout(timeout);
  };
  
  // Agenda CRUD
  const addAgendaItem = (newItem: AgendaItem) => {
    setAgendaItems(prev => [...prev, { ...newItem, id: newItem.id || Date.now() }]);
  };
  const updateAgendaItem = (updatedItem: AgendaItem) => {
    setAgendaItems(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
  };
  const deleteAgendaItem = (id: number) => {
    const itemToDelete = agendaItems.find(item => item.id === id);
    if (!itemToDelete) return;
    if (undoTimeout) clearTimeout(undoTimeout);
    setAgendaItems(prev => prev.filter(item => item.id !== id));
    const handleUndo = () => setAgendaItems(prev => [...prev, itemToDelete]);
    setToastData({message: "Tarefa excluída.", onUndo: handleUndo});
    const timeout = setTimeout(() => setToastData(null), 5000);
    setUndoTimeout(timeout);
  };

  // Profile and Settings
  const handleSettingsChange = (settings: { time: string, enabled: boolean }) => {
    setNotificationTime(settings.time);
    setNotificationsEnabled(settings.enabled);
  };
  
  // Financial Items CRUD
  const addBill = (bill: CardBill) => setBills(prev => [...prev, { ...bill, id: bill.id || Date.now() }]);
  const updateBill = (updatedBill: CardBill) => setBills(prev => prev.map(b => b.id === updatedBill.id ? updatedBill : b));
  const addSalary = (salary: Salary) => setSalaries(prev => [...prev, { ...salary, id: salary.id || Date.now() }]);
  const updateSalary = (updatedSalary: Salary) => setSalaries(prev => prev.map(s => s.id === updatedSalary.id ? updatedSalary : s));

  // Proactive financial confirmation logic
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const pendingBills = bills.filter(b => b.dueDate === today && b.status === 'pending').map(item => ({ type: 'bill' as const, item }));
    const pendingSalaries = salaries.filter(s => s.payDate === today && s.status === 'pending').map(item => ({ type: 'salary' as const, item }));
    setConfirmationQueue([...pendingBills, ...pendingSalaries]);
  }, [isAuthenticated, bills, salaries]);

  const handleFinancialConfirmation = (confirmed: boolean) => {
    const currentItem = confirmationQueue[0];
    if (!currentItem) return;

    if (confirmed) {
        if (currentItem.type === 'bill') {
            const bill = currentItem.item;
            addTransaction({
                id: Date.now(),
                type: 'expense',
                category: 'Fatura do Cartão',
                description: `Pagamento da fatura - ${bill.cardName}`,
                amount: bill.amount,
                date: new Date().toISOString().split('T')[0],
            });
            updateBill({ ...bill, status: 'paid' });
            setToastData({ message: "Pagamento de fatura registrado!" });
        } else if (currentItem.type === 'salary') {
            const salary = currentItem.item;
            addTransaction({
                id: Date.now(),
                type: 'income',
                category: 'Salário',
                description: `Salário recebido - ${salary.source}`,
                amount: salary.amount,
                date: new Date().toISOString().split('T')[0],
            });
            updateSalary({ ...salary, status: 'received' });
            setToastData({ message: "Recebimento de salário registrado!" });
        }
    }
    setConfirmationQueue(prev => prev.slice(1)); // Move to next item in queue
  };

  // Notification Logic
  useEffect(() => {
    if (!notificationsEnabled) return;
    const intervalId = setInterval(() => {
        const now = new Date();
        const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        if (currentTime === notificationTime) {
            const today = now.toISOString().split('T')[0];
            const todaysTasks = agendaItems.filter(item => item.date === today && !item.completed);
            if (todaysTasks.length > 0) {
                let message = `Lembrete! Você tem ${todaysTasks.length} tarefa(s) para hoje.`;
                setToastData({ message });
            }
        }
    }, 60000);
    return () => clearInterval(intervalId);
  }, [notificationsEnabled, notificationTime, agendaItems]);
  
  const closeToast = () => {
    if(undoTimeout) clearTimeout(undoTimeout);
    setToastData(null);
  };

  if (!isAuthenticated) {
    return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <>
      <div className="flex h-screen bg-light font-sans overflow-hidden">
        <Sidebar 
          currentPage={currentPage} 
          setPage={(page: Page) => { setCurrentPage(page); setSidebarOpen(false); }} 
          logout={() => setIsAuthenticated(false)}
          isSidebarOpen={isSidebarOpen}
        />
        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="md:hidden flex items-center justify-between bg-white shadow p-4 z-30">
              <h1 className="text-xl font-bold text-primary">Nylus 1.0</h1>
              <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="text-primary p-2" aria-label="Open menu">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
              </button>
          </header>
          <main className="flex-1 overflow-y-auto transition-all duration-300">
               <MainContent 
                  page={currentPage} 
                  setPage={setCurrentPage}
                  transactions={transactions}
                  addTransaction={addTransaction}
                  updateTransaction={updateTransaction}
                  deleteTransaction={deleteTransaction}
                  agendaItems={agendaItems}
                  addAgendaItem={addAgendaItem}
                  updateAgendaItem={updateAgendaItem}
                  deleteAgendaItem={deleteAgendaItem}
                  userProfile={userProfile}
                  updateUserProfile={setUserProfile}
                  notificationsEnabled={notificationsEnabled}
                  notificationTime={notificationTime}
                  onSettingsChange={handleSettingsChange}
                  bills={bills}
                  salaries={salaries}
                  onAddBill={() => setBillModalOpen(true)}
                  onAddSalary={() => setSalaryModalOpen(true)}
              />
          </main>
        </div>
        {isSidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-20 md:hidden" />}
      </div>
      
      {/* Modals and Toasts */}
      <BillModal isOpen={isBillModalOpen} onClose={() => setBillModalOpen(false)} onSave={(bill) => { addBill(bill); setBillModalOpen(false); }} />
      <SalaryModal isOpen={isSalaryModalOpen} onClose={() => setSalaryModalOpen(false)} onSave={(salary) => { addSalary(salary); setSalaryModalOpen(false); }} />
      {confirmationQueue.length > 0 && <FinancialConfirmationModal item={confirmationQueue[0]} onConfirm={handleFinancialConfirmation} />}
      {toastData && <Toast message={toastData.message} onUndo={toastData.onUndo} onClose={closeToast} undoText="Desfazer" />}
    </>
  );
};

export default App;