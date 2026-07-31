import { useState, useCallback } from 'react';
import './App.css';
import { VaultData, ExpenseItem, Friend, SplitItem, SavingsGoal } from './types';
import {
  loadModularVault,
  saveExpenseFile,
  deleteExpenseFile,
  saveFriendFile,
  saveSplitFile,
  saveSavingsFile,
  saveBudgetConfig,
} from './services/vaultStorage';

import { Header } from './components/Header';
import { DailySafeSpendCard } from './components/DailySafeSpendCard';
import { ExpenseTracker } from './components/ExpenseTracker';
import { UdyaDetoSplits } from './components/UdyaDetoSplits';
import { SavingsAndLimits } from './components/SavingsAndLimits';
import { VisualAnalytics } from './components/VisualAnalytics';
import { SyncthingVaultModal } from './components/SyncthingVaultModal';

export function App() {
  const [vaultData, setVaultData] = useState<VaultData>(loadModularVault);
  const [activeTab, setActiveTab] = useState<'expenses' | 'splits' | 'savings' | 'analytics'>('expenses');
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);

  const refreshState = useCallback(() => {
    setVaultData(loadModularVault());
  }, []);

  // Handler functions with individual file persistence
  const handleUpdateBudget = (monthlyStipend: number, savingsAllocation: number) => {
    const updatedBudget = {
      ...vaultData.budget,
      monthlyStipend,
      savingsAllocation,
    };
    saveBudgetConfig(updatedBudget);
    refreshState();
  };

  const handleAddExpense = (expense: Omit<ExpenseItem, 'id'>) => {
    const newItem: ExpenseItem = {
      ...expense,
      id: `exp_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    };
    saveExpenseFile(newItem);
    refreshState();
  };

  const handleDeleteExpense = (id: string) => {
    deleteExpenseFile(id);
    refreshState();
  };

  const handleAddFriend = (friend: Omit<Friend, 'id'>) => {
    const newFriend: Friend = {
      ...friend,
      id: `f_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    };
    saveFriendFile(newFriend);
    refreshState();
  };

  const handleAddSplit = (split: Omit<SplitItem, 'id'>) => {
    const newSplit: SplitItem = {
      ...split,
      id: `s_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    };
    saveSplitFile(newSplit);
    refreshState();
  };

  const handleSettleParticipant = (splitId: string, friendId: string) => {
    const targetSplit = vaultData.splits.find(s => s.id === splitId);
    if (!targetSplit) return;

    const updatedSplit: SplitItem = {
      ...targetSplit,
      participants: targetSplit.participants.map(p => {
        if (p.friendId === friendId) {
          return { ...p, settled: true };
        }
        return p;
      }),
    };

    saveSplitFile(updatedSplit);
    refreshState();
  };

  const handleAddSavingsGoal = (goal: Omit<SavingsGoal, 'id'>) => {
    const newGoal: SavingsGoal = {
      ...goal,
      id: `g_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    };
    saveSavingsFile(newGoal);
    refreshState();
  };

  const handleContributeSavings = (goalId: string, amount: number) => {
    const targetGoal = vaultData.savingsGoals.find(g => g.id === goalId);
    if (!targetGoal) return;

    const updatedGoal: SavingsGoal = {
      ...targetGoal,
      savedAmount: targetGoal.savedAmount + amount,
    };
    saveSavingsFile(updatedGoal);
    refreshState();
  };

  return (
    <div className="notebook-page">
      {/* Header with Logo and Syncthing Button */}
      <Header vaultData={vaultData} onOpenSyncModal={() => setIsSyncModalOpen(true)} />

      {/* Navigation Tabs */}
      <div className="notebook-tabs">
        <button
          className={`tab-btn ${activeTab === 'expenses' ? 'active' : ''}`}
          onClick={() => setActiveTab('expenses')}
        >
          📝 Daily Expenses & Safe Spend
        </button>

        <button
          className={`tab-btn ${activeTab === 'splits' ? 'active' : ''}`}
          onClick={() => setActiveTab('splits')}
        >
          🤝 Friend Splits & IOUs
        </button>

        <button
          className={`tab-btn ${activeTab === 'savings' ? 'active' : ''}`}
          onClick={() => setActiveTab('savings')}
        >
          🎯 Savings & Limits
        </button>

        <button
          className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          📊 Charts & Analytics
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'expenses' && (
        <>
          <DailySafeSpendCard vaultData={vaultData} onUpdateBudget={handleUpdateBudget} />
          <ExpenseTracker
            vaultData={vaultData}
            onAddExpense={handleAddExpense}
            onDeleteExpense={handleDeleteExpense}
          />
        </>
      )}

      {activeTab === 'splits' && (
        <UdyaDetoSplits
          vaultData={vaultData}
          onAddFriend={handleAddFriend}
          onAddSplit={handleAddSplit}
          onSettleParticipant={handleSettleParticipant}
        />
      )}

      {activeTab === 'savings' && (
        <SavingsAndLimits
          vaultData={vaultData}
          onAddSavingsGoal={handleAddSavingsGoal}
          onContributeSavings={handleContributeSavings}
        />
      )}

      {activeTab === 'analytics' && <VisualAnalytics vaultData={vaultData} />}

      {/* Syncthing Vault Import/Export Modal */}
      <SyncthingVaultModal
        isOpen={isSyncModalOpen}
        onClose={() => setIsSyncModalOpen(false)}
        vaultData={vaultData}
        onRefreshData={refreshState}
      />
    </div>
  );
}

export default App;
