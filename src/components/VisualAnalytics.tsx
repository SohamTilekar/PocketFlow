import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { VaultData } from '../types';
import { CATEGORIES } from '../constants/categories';
import { Lightbulb } from 'lucide-react';

interface VisualAnalyticsProps {
  vaultData: VaultData;
}

export const VisualAnalytics: React.FC<VisualAnalyticsProps> = ({ vaultData }) => {
  // Aggregate expenses per category
  const categoryMap: { [catId: string]: number } = {};
  vaultData.expenses.forEach(e => {
    categoryMap[e.category] = (categoryMap[e.category] || 0) + e.amount;
  });

  const chartData = CATEGORIES.map(cat => ({
    name: cat.label,
    value: categoryMap[cat.id] || 0,
    color: cat.color,
  })).filter(d => d.value > 0);

  const totalSpent = chartData.reduce((sum, d) => sum + d.value, 0);

  // Payment mode breakdown
  const upiTotal = vaultData.expenses.filter(e => e.paymentMode === 'upi').reduce((sum, e) => sum + e.amount, 0);
  const cashTotal = vaultData.expenses.filter(e => e.paymentMode === 'cash').reduce((sum, e) => sum + e.amount, 0);

  // Top spending category
  const topCat = [...chartData].sort((a, b) => b.value - a.value)[0];

  return (
    <div className="paper-card" style={{ marginBottom: '1.5rem' }}>
      <div style={{ marginBottom: '1.25rem' }}>
        <h2 className="handwriting" style={{ fontSize: '1.6rem', color: 'var(--text-primary)' }}>
          📊 Expense Charts & Visual Analytics
        </h2>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          Visual pie charts, category breakdown, and student spending habits.
        </p>
      </div>

      <div className="grid-2" style={{ gap: '1.5rem', alignItems: 'center' }}>
        {/* Pie Chart */}
        <div style={{ width: '100%', height: 260 }}>
          {chartData.length === 0 ? (
            <div style={{ textAlign: 'center', paddingTop: '4rem', color: 'var(--text-muted)' }}>
              No expenses recorded to generate pie chart yet.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any) => [`₹${Number(val).toLocaleString('en-IN')}`, 'Amount']}
                  contentStyle={{ backgroundColor: '#FFFFFF', borderRadius: '8px', border: '1px solid var(--card-border)' }}
                />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Insight Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {topCat && (
            <div className="paper-card" style={{ background: '#F0F4F8', borderColor: '#CBD5E1', padding: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.85rem' }}>
                <Lightbulb size={16} />
                <span>Highest Expenditure Insight</span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginTop: '0.25rem' }}>
                Your highest spending is on <strong style={{ color: topCat.color }}>{topCat.name}</strong> taking{' '}
                <strong>{Math.round((topCat.value / Math.max(1, totalSpent)) * 100)}%</strong> of your total expenses (₹{topCat.value}).
              </p>
            </div>
          )}

          <div className="grid-2" style={{ gap: '0.75rem' }}>
            <div className="metric-card" style={{ background: '#FFFFFF', padding: '0.85rem' }}>
              <div className="metric-label">UPI Payments</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                ₹{upiTotal.toLocaleString('en-IN')}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                {Math.round((upiTotal / Math.max(1, totalSpent)) * 100)}% of total
              </div>
            </div>

            <div className="metric-card" style={{ background: '#FFFFFF', padding: '0.85rem' }}>
              <div className="metric-label">Cash</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                ₹{cashTotal.toLocaleString('en-IN')}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                {Math.round((cashTotal / Math.max(1, totalSpent)) * 100)}% of total
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
