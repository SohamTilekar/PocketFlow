import React, { useState } from 'react';
import { Plus, Trash2, Search, Filter, Calendar, CreditCard, Banknote, Tag } from 'lucide-react';
import { VaultData, ExpenseItem } from '../types';
import { CATEGORIES, getCategoryColor, getCategoryLabel } from '../constants/categories';

interface ExpenseTrackerProps {
  vaultData: VaultData;
  onAddExpense: (expense: Omit<ExpenseItem, 'id'>) => void;
  onDeleteExpense: (id: string) => void;
}

export const ExpenseTracker: React.FC<ExpenseTrackerProps> = ({ vaultData, onAddExpense, onDeleteExpense }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Form State
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]?.id || 'food_canteen');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentMode, setPaymentMode] = useState<'upi' | 'cash' | 'card' | 'other'>('upi');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;

    onAddExpense({
      title,
      amount: parseFloat(amount),
      category,
      date,
      paymentMode,
      notes: notes.trim() || undefined,
    });

    setTitle('');
    setAmount('');
    setNotes('');
    setShowAddForm(false);
  };

  // Filtered Expenses
  const filteredExpenses = vaultData.expenses.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (item.notes && item.notes.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="paper-card" style={{ marginBottom: '1.5rem' }}>
      {/* Title & Action */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <h2 className="handwriting" style={{ fontSize: '1.75rem', color: 'var(--text-primary)' }}>
            📝 Daily Expenses & Transactions Ledger
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            {vaultData.expenses.length} entries recorded in modular file storage
          </p>
        </div>

        <button
          className="btn-notebook btn-primary"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          <Plus size={18} />
          <span>{showAddForm ? 'Close Form' : 'Add Expense Entry'}</span>
        </button>
      </div>

      {/* Add Expense Form */}
      {showAddForm && (
        <form onSubmit={handleSubmit} style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '12px', marginBottom: '1.5rem', border: '1px solid var(--card-border)' }}>
          <h3 className="handwriting" style={{ fontSize: '1.3rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            ✨ New Expense Entry
          </h3>

          <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Expense Description / Title *
              </label>
              <input
                type="text"
                className="input-notebook"
                placeholder="e.g. Special Chai & Maskabun"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Amount (₹) *
              </label>
              <input
                type="number"
                step="any"
                className="input-notebook"
                placeholder="e.g. 35"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid-3" style={{ gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Category
              </label>
              <select
                className="input-notebook"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                {CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Date
              </label>
              <input
                type="date"
                className="input-notebook"
                value={date}
                onChange={e => setDate(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Payment Mode
              </label>
              <select
                className="input-notebook"
                value={paymentMode}
                onChange={e => setPaymentMode(e.target.value as any)}
              >
                <option value="upi">UPI (GPay / PhonePe / Paytm)</option>
                <option value="cash">Cash</option>
                <option value="card">Card / NetBanking</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
              Notes / Location (Optional)
            </label>
            <input
              type="text"
              className="input-notebook"
              placeholder="e.g. Evening break with Rahul at college canteen"
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
            <button type="button" className="btn-notebook" onClick={() => setShowAddForm(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-notebook btn-primary">
              Save Expense to Vault
            </button>
          </div>
        </form>
      )}

      {/* Filter and Search Bar */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '220px' }}>
          <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="input-notebook"
            style={{ paddingLeft: '2.2rem' }}
            placeholder="Search expenses..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Filter size={16} color="var(--text-secondary)" />
          <select
            className="input-notebook"
            style={{ minWidth: '160px' }}
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Expense List Table / Cards */}
      {filteredExpenses.length === 0 ? (
        <div style={{ textTransform: 'none', textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)', background: '#F8FAFC', borderRadius: '10px', border: '1px dashed var(--card-border)' }}>
          No expense entries found matching your search.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {filteredExpenses.map(item => {
            const catColor = getCategoryColor(item.category);
            const catLabel = getCategoryLabel(item.category);

            return (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.85rem 1rem',
                  background: '#FFFFFF',
                  border: '1px solid var(--card-border)',
                  borderRadius: '10px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
                  gap: '1rem',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flex: 1, minWidth: '240px' }}>
                  <div
                    style={{
                      width: '10px',
                      height: '38px',
                      borderRadius: '4px',
                      backgroundColor: catColor,
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                      {item.title}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <Tag size={12} color={catColor} />
                        <strong>{catLabel}</strong>
                      </span>
                      <span>•</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <Calendar size={12} />
                        {item.date}
                      </span>
                      <span>•</span>
                      <span className="stamp-badge primary" style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem' }}>
                        {item.paymentMode === 'upi' ? <CreditCard size={11} /> : <Banknote size={11} />}
                        {item.paymentMode.toUpperCase()}
                      </span>
                    </div>
                    {item.notes && (
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem', fontStyle: 'italic' }}>
                        "{item.notes}"
                      </div>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    ₹{item.amount.toLocaleString('en-IN')}
                  </div>

                  <button
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--status-danger)',
                      cursor: 'pointer',
                      padding: '0.4rem',
                      borderRadius: '6px',
                      opacity: 0.7,
                      transition: 'opacity 0.15s ease',
                    }}
                    title="Delete Expense Entry"
                    onClick={() => onDeleteExpense(item.id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
