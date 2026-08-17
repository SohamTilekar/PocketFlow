import React, { useState } from 'react';
import { Target, Plus, PiggyBank, Award, AlertCircle } from 'lucide-react';
import { VaultData, SavingsGoal } from '../types';
import { getCategoryColor, getCategoryLabel } from '../constants/categories';

interface SavingsAndLimitsProps {
  vaultData: VaultData;
  onAddSavingsGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  onContributeSavings: (goalId: string, amount: number) => void;
}

export const SavingsAndLimits: React.FC<SavingsAndLimitsProps> = ({
  vaultData,
  onAddSavingsGoal,
  onContributeSavings,
}) => {
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [contributingGoalId, setContributingGoalId] = useState<string | null>(null);
  const [contribAmount, setContribAmount] = useState('');

  // Form State
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [savedAmount, setSavedAmount] = useState('0');
  const [category, setCategory] = useState('General');

  const handleGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = parseFloat(targetAmount);
    const saved = parseFloat(savedAmount) || 0;
    if (!title || isNaN(target) || target <= 0) return;

    onAddSavingsGoal({
      title,
      targetAmount: target,
      savedAmount: saved,
      category,
    });

    setTitle('');
    setTargetAmount('');
    setSavedAmount('0');
    setShowAddGoal(false);
  };

  const handleContribSubmit = (e: React.FormEvent, goalId: string) => {
    e.preventDefault();
    const amount = parseFloat(contribAmount);
    if (isNaN(amount) || amount <= 0) return;

    onContributeSavings(goalId, amount);
    setContribAmount('');
    setContributingGoalId(null);
  };

  // Calculate Category Limit Expenditures for current month
  const currentMonthStr = new Date().toISOString().substring(0, 7);
  const currentMonthExpenses = vaultData.expenses.filter(e => e.date.startsWith(currentMonthStr));

  const categorySpentMap: { [catId: string]: number } = {};
  currentMonthExpenses.forEach(e => {
    categorySpentMap[e.category] = (categorySpentMap[e.category] || 0) + e.amount;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Category Budget Limits Card */}
      <div className="paper-card">
        <div style={{ marginBottom: '1.25rem' }}>
          <h2 className="handwriting" style={{ fontSize: '1.75rem', color: 'var(--text-primary)' }}>
            🎯 Category Budget Limits (Current Month)
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            Track actual spending against target category allowances.
          </p>
        </div>

        <div className="grid-2" style={{ gap: '1.25rem' }}>
          {vaultData.budget.categoryLimits.map(item => {
            const catColor = getCategoryColor(item.categoryId);
            const catLabel = getCategoryLabel(item.categoryId);
            const spent = categorySpentMap[item.categoryId] || 0;
            const percent = Math.min(100, Math.round((spent / item.limitAmount) * 100));

            return (
              <div
                key={item.categoryId}
                style={{
                  background: '#F8FAFC',
                  border: '1px solid var(--card-border)',
                  borderRadius: '10px',
                  padding: '1rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: catColor }} />
                    <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{catLabel}</span>
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    ₹{spent.toLocaleString('en-IN')} / ₹{item.limitAmount.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="progress-bar-bg">
                  <div
                    className="progress-bar-fill"
                    style={{
                      width: `${percent}%`,
                      background: percent >= 100 ? 'var(--status-danger)' : percent > 75 ? 'var(--brand-primary)' : catColor,
                    }}
                  />
                </div>

                {percent >= 100 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--status-danger)', fontSize: '0.72rem', marginTop: '0.4rem', fontWeight: 600 }}>
                    <AlertCircle size={13} />
                    <span>Over budget limit!</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Savings Goals Card */}
      <div className="paper-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <h2 className="handwriting" style={{ fontSize: '1.75rem', color: 'var(--text-primary)' }}>
              🐷 Student Savings Goals & Piggy Bank
            </h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Set aside funds for trips, gadgets, or emergency reserves.
            </p>
          </div>

          <button className="btn-notebook btn-primary" onClick={() => setShowAddGoal(!showAddGoal)}>
            <Plus size={16} />
            <span>Add Savings Goal</span>
          </button>
        </div>

        {/* Add Goal Form */}
        {showAddGoal && (
          <form onSubmit={handleGoalSubmit} style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '12px', marginBottom: '1.5rem', border: '1px solid var(--card-border)' }}>
            <h3 className="handwriting" style={{ fontSize: '1.3rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
              ✨ Create New Savings Target
            </h3>

            <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Goal Title *
                </label>
                <input
                  type="text"
                  className="input-notebook"
                  placeholder="e.g. Goa Trip College Break"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Target Amount (₹) *
                </label>
                <input
                  type="number"
                  step="any"
                  className="input-notebook"
                  placeholder="e.g. 4000"
                  value={targetAmount}
                  onChange={e => setTargetAmount(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Initial Saved Amount (₹)
                </label>
                <input
                  type="number"
                  step="any"
                  className="input-notebook"
                  placeholder="0"
                  value={savedAmount}
                  onChange={e => setSavedAmount(e.target.value)}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Category Tag
                </label>
                <input
                  type="text"
                  className="input-notebook"
                  placeholder="e.g. Travel / Gadgets"
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button type="button" className="btn-notebook" onClick={() => setShowAddGoal(false)}>
                Cancel
              </button>
              <button type="submit" className="btn-notebook btn-primary">
                Save Goal
              </button>
            </div>
          </form>
        )}

        {/* Savings Goals Grid */}
        {vaultData.savingsGoals.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--text-muted)', background: '#F8FAFC', borderRadius: '10px' }}>
            No active savings goals. Click "Add Savings Goal" to set a target!
          </div>
        ) : (
          <div className="grid-2" style={{ gap: '1rem' }}>
            {vaultData.savingsGoals.map(goal => {
              const percent = Math.min(100, Math.round((goal.savedAmount / Math.max(1, goal.targetAmount)) * 100));
              const isCompleted = goal.savedAmount >= goal.targetAmount;

              return (
                <div key={goal.id} style={{ background: '#FFFFFF', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '1.25rem', boxShadow: 'var(--shadow-card)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.6rem' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
                        {goal.title}
                      </div>
                      <span className="stamp-badge primary" style={{ fontSize: '0.7rem', marginTop: '0.2rem' }}>
                        {goal.category || 'Savings'}
                      </span>
                    </div>

                    {isCompleted ? (
                      <span className="stamp-badge success">
                        <Award size={13} /> Completed
                      </span>
                    ) : (
                      <span className="stamp-badge" style={{ background: 'var(--brand-light)', color: 'var(--brand-primary)' }}>
                        <Target size={13} /> {percent}%
                      </span>
                    )}
                  </div>

                  <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                    ₹{goal.savedAmount.toLocaleString('en-IN')} <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)' }}>/ ₹{goal.targetAmount.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="progress-bar-bg" style={{ marginBottom: '1rem' }}>
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: `${percent}%`,
                        background: isCompleted ? 'var(--status-success)' : 'var(--brand-primary)',
                      }}
                    />
                  </div>

                  {/* Add Contribution */}
                  {contributingGoalId === goal.id ? (
                    <form onSubmit={e => handleContribSubmit(e, goal.id)} style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                      <input
                        type="number"
                        step="any"
                        className="input-notebook"
                        placeholder="Amount ₹"
                        value={contribAmount}
                        onChange={e => setContribAmount(e.target.value)}
                        style={{ padding: '0.35rem 0.6rem', fontSize: '0.85rem' }}
                        autoFocus
                        required
                      />
                      <button type="submit" className="btn-notebook btn-primary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>
                        Add
                      </button>
                      <button type="button" className="btn-notebook" style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem' }} onClick={() => setContributingGoalId(null)}>
                        ✕
                      </button>
                    </form>
                  ) : (
                    <button
                      className="btn-notebook"
                      style={{ width: '100%', justifyContent: 'center', fontSize: '0.8rem', padding: '0.4rem' }}
                      onClick={() => {
                        setContributingGoalId(goal.id);
                        setContribAmount('');
                      }}
                    >
                      <PiggyBank size={15} />
                      <span>Contribute Savings</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
