import React, { useState } from 'react';
import { ShieldCheck, Edit3, Calendar, Sparkles, TrendingUp, AlertTriangle } from 'lucide-react';
import { VaultData } from '../types';

interface DailySafeSpendCardProps {
  vaultData: VaultData;
  onUpdateBudget: (monthlyStipend: number, savingsAllocation: number) => void;
}

export const DailySafeSpendCard: React.FC<DailySafeSpendCardProps> = ({ vaultData, onUpdateBudget }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [stipendInput, setStipendInput] = useState(vaultData.budget.monthlyStipend.toString());
  const [savingsInput, setSavingsInput] = useState(vaultData.budget.savingsAllocation.toString());

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const currentDate = now.getDate();

  // Days in month
  const totalDaysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysRemaining = Math.max(1, totalDaysInMonth - currentDate + 1);

  // Month expense total
  const currentMonthPrefix = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`;
  const monthExpenses = vaultData.expenses.filter(e => e.date.startsWith(currentMonthPrefix));
  const totalMonthSpent = monthExpenses.reduce((sum, e) => sum + e.amount, 0);

  const { monthlyStipend, savingsAllocation } = vaultData.budget;
  const netSpendableBudget = Math.max(0, monthlyStipend - savingsAllocation);
  const remainingBudget = netSpendableBudget - totalMonthSpent;

  // Daily Safe Spend Calculation
  const safeSpendPerDay = remainingBudget > 0 ? Math.floor(remainingBudget / daysRemaining) : 0;
  const percentSpent = netSpendableBudget > 0 ? Math.min(100, Math.round((totalMonthSpent / netSpendableBudget) * 100)) : 0;

  const handleSaveBudget = (e: React.FormEvent) => {
    e.preventDefault();
    const stipend = parseFloat(stipendInput) || 0;
    const savings = parseFloat(savingsInput) || 0;
    onUpdateBudget(stipend, savings);
    setIsEditing(false);
  };

  return (
    <div className="paper-card margin-accent" style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={24} color="var(--brand-primary)" />
            <h2 className="handwriting" style={{ fontSize: '1.75rem', color: 'var(--text-primary)' }}>
              Today's Safe Daily Spend limit
            </h2>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
            Calculated after deducting savings goal & previous expenses across remaining {daysRemaining} days.
          </p>
        </div>

        <button
          className="btn-notebook"
          style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
          onClick={() => {
            setStipendInput(vaultData.budget.monthlyStipend.toString());
            setSavingsInput(vaultData.budget.savingsAllocation.toString());
            setIsEditing(!isEditing);
          }}
        >
          <Edit3 size={15} />
          <span>{isEditing ? 'Cancel' : 'Edit Budget'}</span>
        </button>
      </div>

      {isEditing && (
        <form onSubmit={handleSaveBudget} style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '10px', marginBottom: '1.25rem', border: '1px dashed var(--card-border)' }}>
          <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Monthly Pocket Money / Stipend (₹)
              </label>
              <input
                type="number"
                className="input-notebook"
                value={stipendInput}
                onChange={e => setStipendInput(e.target.value)}
                placeholder="e.g. 6000"
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Monthly Savings Goal Allocation (₹)
              </label>
              <input
                type="number"
                className="input-notebook"
                value={savingsInput}
                onChange={e => setSavingsInput(e.target.value)}
                placeholder="e.g. 1000"
                required
              />
            </div>
          </div>
          <button type="submit" className="btn-notebook btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            Save Budget Configuration
          </button>
        </form>
      )}

      {/* Main Metric Cards */}
      <div className="grid-3" style={{ marginBottom: '1.25rem' }}>
        <div className="metric-card" style={{ background: remainingBudget < 0 ? '#FEF2F2' : '#FFFFFF' }}>
          <div className="metric-label" style={{ color: remainingBudget < 0 ? 'var(--status-danger)' : 'var(--brand-primary)' }}>
            Safe Spend / Day
          </div>
          <div className="metric-value" style={{ color: remainingBudget < 0 ? 'var(--status-danger)' : 'var(--text-primary)' }}>
            ₹{safeSpendPerDay.toLocaleString('en-IN')}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.2rem' }}>
            <Calendar size={13} />
            <span>{daysRemaining} days left in {now.toLocaleString('default', { month: 'long' })}</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Remaining Monthly Budget</div>
          <div className="metric-value">
            ₹{Math.max(0, remainingBudget).toLocaleString('en-IN')}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.2rem' }}>
            <TrendingUp size={13} />
            <span>From Net Budget of ₹{netSpendableBudget.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Monthly Pocket Money</div>
          <div className="metric-value">
            ₹{monthlyStipend.toLocaleString('en-IN')}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--status-success)', display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.2rem' }}>
            <Sparkles size={13} />
            <span>₹{savingsAllocation.toLocaleString('en-IN')} allocated to Savings</span>
          </div>
        </div>
      </div>

      {/* Budget Progress Bar */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.4rem' }}>
          <span>Budget Spent: ₹{totalMonthSpent.toLocaleString('en-IN')} of ₹{netSpendableBudget.toLocaleString('en-IN')}</span>
          <span>{percentSpent}%</span>
        </div>
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{
              width: `${percentSpent}%`,
              background: percentSpent > 90 ? 'var(--status-danger)' : percentSpent > 70 ? 'var(--brand-primary)' : 'var(--status-success)',
            }}
          />
        </div>
        {percentSpent > 85 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--status-danger)', fontSize: '0.78rem', marginTop: '0.5rem', fontWeight: 600 }}>
            <AlertTriangle size={15} />
            <span>Warning: You have used {percentSpent}% of your monthly spendable budget!</span>
          </div>
        )}
      </div>
    </div>
  );
};
