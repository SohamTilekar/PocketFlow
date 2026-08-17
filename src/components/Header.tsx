import React from 'react';
import { FolderSync, Wallet, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { VaultData } from '../types';
import { getActiveFolderName } from '../services/vaultStorage';

interface HeaderProps {
  vaultData: VaultData;
  onOpenSyncModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ vaultData, onOpenSyncModal }) => {
  const activeFolder = getActiveFolderName();

  // Calculate current month spending
  const currentMonthStr = new Date().toISOString().substring(0, 7);
  const monthExpenses = vaultData.expenses.filter(e => e.date.startsWith(currentMonthStr));
  const totalSpentThisMonth = monthExpenses.reduce((sum, e) => sum + e.amount, 0);

  // Calculate Friend splits summary
  let friendOwesMe = 0;
  let iOweFriend = 0;

  vaultData.splits.forEach(split => {
    if (split.paidByFriendId === 'self') {
      split.participants.forEach(p => {
        if (p.friendId !== 'self' && !p.settled) {
          friendOwesMe += p.shareAmount;
        }
      });
    } else {
      split.participants.forEach(p => {
        if (p.friendId === 'self' && !p.settled) {
          iOweFriend += p.shareAmount;
        }
      });
    }
  });

  return (
    <header className="notebook-header">
      <div>
        <div className="brand-title">
          <span>Khata</span>
          <span style={{ fontSize: '1.5rem', color: 'var(--brand-primary)' }}>खाता</span>
        </div>
        <div className="brand-subtitle">
          Modular Syncthing-Powered Student Expense Ledger & Safe Spend
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <div className="stamp-badge primary" title="Spent this month">
            <Wallet size={14} />
            <span>₹{totalSpentThisMonth.toLocaleString('en-IN')} Spent</span>
          </div>

          {friendOwesMe > 0 && (
            <div className="stamp-badge success" title="Friends owe you">
              <ArrowDownLeft size={14} />
              <span>+₹{friendOwesMe.toLocaleString('en-IN')}</span>
            </div>
          )}

          {iOweFriend > 0 && (
            <div className="stamp-badge danger" title="You owe friends">
              <ArrowUpRight size={14} />
              <span>-₹{iOweFriend.toLocaleString('en-IN')}</span>
            </div>
          )}
        </div>

        <button className="btn-notebook btn-primary" onClick={onOpenSyncModal}>
          <FolderSync size={18} />
          <span>{activeFolder ? `Vault: ${activeFolder}` : 'Syncthing Vault'}</span>
        </button>
      </div>
    </header>
  );
};
