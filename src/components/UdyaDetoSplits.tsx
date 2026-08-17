import React, { useState } from 'react';
import { Plus, CheckCircle, Clock, QrCode, Phone, Star, UserPlus } from 'lucide-react';
import { VaultData, Friend, SplitItem, SplitParticipant } from '../types';

interface UdyaDetoSplitsProps {
  vaultData: VaultData;
  onAddFriend: (friend: Omit<Friend, 'id'>) => void;
  onAddSplit: (split: Omit<SplitItem, 'id'>) => void;
  onSettleParticipant: (splitId: string, friendId: string) => void;
}

export const UdyaDetoSplits: React.FC<UdyaDetoSplitsProps> = ({
  vaultData,
  onAddFriend,
  onAddSplit,
  onSettleParticipant,
}) => {
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [showAddSplit, setShowAddSplit] = useState(false);

  // Add Friend Form State
  const [friendName, setFriendName] = useState('');
  const [friendUpi, setFriendUpi] = useState('');
  const [friendPhone, setFriendPhone] = useState('');
  const [trustScore, setTrustScore] = useState(5);

  // Add Split Form State
  const [splitTitle, setSplitTitle] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [paidBy, setPaidBy] = useState('self');
  const [splitDate, setSplitDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedFriendIds, setSelectedFriendIds] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  // Handle Add Friend
  const handleFriendSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!friendName) return;

    const colors = ['#F59E0B', '#EC4899', '#3B82F6', '#10B981', '#8B5CF6', '#F97316'];
    const avatarColor = colors[Math.floor(Math.random() * colors.length)];

    onAddFriend({
      name: friendName,
      upiId: friendUpi.trim() || undefined,
      phone: friendPhone.trim() || undefined,
      trustScore,
      avatarColor,
    });

    setFriendName('');
    setFriendUpi('');
    setFriendPhone('');
    setShowAddFriend(false);
  };

  // Handle Add Split
  const handleSplitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(totalAmount);
    if (!splitTitle || isNaN(amountNum) || amountNum <= 0) return;

    // Total participants = self + selected friends
    const allParticipantsIds = ['self', ...selectedFriendIds];
    const equalShare = parseFloat((amountNum / allParticipantsIds.length).toFixed(2));

    const participants: SplitParticipant[] = allParticipantsIds.map(fId => ({
      friendId: fId,
      shareAmount: equalShare,
      settled: fId === paidBy, // Person who paid is automatically settled
    }));

    onAddSplit({
      title: splitTitle,
      totalAmount: amountNum,
      paidByFriendId: paidBy,
      date: splitDate,
      participants,
      notes: notes.trim() || undefined,
    });

    setSplitTitle('');
    setTotalAmount('');
    setNotes('');
    setSelectedFriendIds([]);
    setShowAddSplit(false);
  };

  // Calculate Net Totals
  let totalFriendsOweMe = 0;
  let totalIOweFriends = 0;

  vaultData.splits.forEach(split => {
    if (split.paidByFriendId === 'self') {
      split.participants.forEach(p => {
        if (p.friendId !== 'self' && !p.settled) {
          totalFriendsOweMe += p.shareAmount;
        }
      });
    } else {
      split.participants.forEach(p => {
        if (p.friendId === 'self' && !p.settled) {
          totalIOweFriends += p.shareAmount;
        }
      });
    }
  });

  const toggleSelectFriend = (id: string) => {
    if (selectedFriendIds.includes(id)) {
      setSelectedFriendIds(selectedFriendIds.filter(fId => fId !== id));
    } else {
      setSelectedFriendIds([...selectedFriendIds, id]);
    }
  };

  return (
    <div className="paper-card" style={{ marginBottom: '1.5rem' }}>
      {/* Header & Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <h2 className="handwriting" style={{ fontSize: '1.75rem', color: 'var(--text-primary)' }}>
            🤝 "Udya Deto" Friend Splits & Ledger
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            Track hostel canteen splits, Xerox bills, and peer-to-peer IOUs.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button className="btn-notebook" onClick={() => setShowAddFriend(!showAddFriend)}>
            <UserPlus size={16} />
            <span>Add Friend Profile</span>
          </button>

          <button className="btn-notebook btn-primary" onClick={() => setShowAddSplit(!showAddSplit)}>
            <Plus size={16} />
            <span>Create Split Bill</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid-2" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="metric-card" style={{ background: '#F0FDF4', borderColor: '#BBF7D0' }}>
          <div className="metric-label" style={{ color: 'var(--status-success)' }}>Friends Owe You</div>
          <div className="metric-value" style={{ color: 'var(--status-success)' }}>
            ₹{totalFriendsOweMe.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="metric-card" style={{ background: '#FEF2F2', borderColor: '#FECACA' }}>
          <div className="metric-label" style={{ color: 'var(--status-danger)' }}>You Owe Friends</div>
          <div className="metric-value" style={{ color: 'var(--status-danger)' }}>
            ₹{totalIOweFriends.toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      {/* Add Friend Form */}
      {showAddFriend && (
        <form onSubmit={handleFriendSubmit} style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '12px', marginBottom: '1.5rem', border: '1px solid var(--card-border)' }}>
          <h3 className="handwriting" style={{ fontSize: '1.3rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            👤 Add New Friend Profile
          </h3>

          <div className="grid-3" style={{ gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Friend Name *
              </label>
              <input
                type="text"
                className="input-notebook"
                placeholder="e.g. Rahul (Room 102)"
                value={friendName}
                onChange={e => setFriendName(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                UPI ID (For Quick GPay/PhonePe Pay)
              </label>
              <input
                type="text"
                className="input-notebook"
                placeholder="e.g. rahul@okicici"
                value={friendUpi}
                onChange={e => setFriendUpi(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Phone Number
              </label>
              <input
                type="tel"
                className="input-notebook"
                placeholder="e.g. 9876543210"
                value={friendPhone}
                onChange={e => setFriendPhone(e.target.value)}
              />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
              Trust Score (1 to 5 Stars)
            </label>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setTrustScore(star)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: star <= trustScore ? '#F59E0B' : '#D1D5DB',
                  }}
                >
                  <Star size={20} fill={star <= trustScore ? '#F59E0B' : 'none'} />
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
            <button type="button" className="btn-notebook" onClick={() => setShowAddFriend(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-notebook btn-primary">
              Save Friend Profile
            </button>
          </div>
        </form>
      )}

      {/* Add Split Bill Form */}
      {showAddSplit && (
        <form onSubmit={handleSplitSubmit} style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '12px', marginBottom: '1.5rem', border: '1px solid var(--card-border)' }}>
          <h3 className="handwriting" style={{ fontSize: '1.3rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            💸 Create New Split Bill
          </h3>

          <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Split Title *
              </label>
              <input
                type="text"
                className="input-notebook"
                placeholder="e.g. Night Canteen Paratha & Cold Coffee"
                value={splitTitle}
                onChange={e => setSplitTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Total Bill Amount (₹) *
              </label>
              <input
                type="number"
                step="any"
                className="input-notebook"
                placeholder="e.g. 240"
                value={totalAmount}
                onChange={e => setTotalAmount(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Paid By
              </label>
              <select className="input-notebook" value={paidBy} onChange={e => setPaidBy(e.target.value)}>
                <option value="self">You (Self)</option>
                {vaultData.friends.map(f => (
                  <option key={f.id} value={f.id}>
                    {f.name}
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
                value={splitDate}
                onChange={e => setSplitDate(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Select Friends to Split With */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              Select Friends to Include in Equal Split (You are included by default):
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {vaultData.friends.map(f => {
                const isSelected = selectedFriendIds.includes(f.id);
                return (
                  <button
                    type="button"
                    key={f.id}
                    className={`btn-notebook ${isSelected ? 'btn-primary' : ''}`}
                    style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
                    onClick={() => toggleSelectFriend(f.id)}
                  >
                    {isSelected ? '✓ ' : '+ '}
                    {f.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
              Notes (Optional)
            </label>
            <input
              type="text"
              className="input-notebook"
              placeholder="e.g. Equal split share"
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
            <button type="button" className="btn-notebook" onClick={() => setShowAddSplit(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-notebook btn-primary">
              Create Split Entry
            </button>
          </div>
        </form>
      )}

      {/* Friends Directory Cards */}
      {vaultData.friends.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 className="handwriting" style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
            👥 Friends Contacts & UPI Directory
          </h3>
          <div className="grid-3" style={{ gap: '0.75rem' }}>
            {vaultData.friends.map(f => (
              <div key={f.id} style={{ background: '#F8FAFC', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--card-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: f.avatarColor || '#F59E0B', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.8rem' }}>
                    {f.name.charAt(0)}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                    {f.name}
                  </div>
                </div>

                {f.upiId && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <QrCode size={12} color="var(--brand-primary)" />
                    <span>{f.upiId}</span>
                  </div>
                )}
                {f.phone && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Phone size={12} />
                    <span>{f.phone}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Splits List */}
      <h3 className="handwriting" style={{ fontSize: '1.4rem', marginBottom: '0.85rem', color: 'var(--text-primary)' }}>
        📜 Active & Recent Split Bills
      </h3>

      {vaultData.splits.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--text-muted)', background: '#F8FAFC', borderRadius: '10px' }}>
          No split bill records found. Click "Create Split Bill" to add one!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {vaultData.splits.map(split => {
            const payerName = split.paidByFriendId === 'self'
              ? 'You'
              : vaultData.friends.find(f => f.id === split.paidByFriendId)?.name || 'Friend';

            return (
              <div key={split.id} style={{ background: '#FFFFFF', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '1rem', boxShadow: 'var(--shadow-card)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.6rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {split.title}
                    </h4>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Paid by <strong>{payerName}</strong> on {split.date}
                    </div>
                  </div>

                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    ₹{split.totalAmount.toLocaleString('en-IN')}
                  </div>
                </div>

                {/* Participant breakdown */}
                <div style={{ background: '#F8FAFC', borderRadius: '8px', padding: '0.6rem 0.8rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {split.participants.map(p => {
                    const isSelf = p.friendId === 'self';
                    const friendObj = isSelf ? null : vaultData.friends.find(f => f.id === p.friendId);
                    const name = isSelf ? 'You' : (friendObj?.name || 'Friend');

                    return (
                      <div key={p.friendId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          {p.settled ? (
                            <CheckCircle size={15} color="var(--status-success)" />
                          ) : (
                            <Clock size={15} color="var(--status-danger)" />
                          )}
                          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{name}:</span>
                          <span>₹{p.shareAmount}</span>
                        </div>

                        {!p.settled && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            {/* UPI Pay link if I owe friend and friend has UPI */}
                            {split.paidByFriendId !== 'self' && isSelf && friendObj?.upiId && (
                              <a
                                href={`upi://pay?pa=${friendObj.upiId}&pn=${encodeURIComponent(friendObj.name)}&am=${p.shareAmount}&cu=INR`}
                                className="btn-notebook"
                                style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', background: '#EBF3FA', borderColor: '#CBD5E1', color: 'var(--brand-primary)' }}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <QrCode size={12} /> Pay via UPI
                              </a>
                            )}

                            <button
                              className="btn-notebook"
                              style={{ fontSize: '0.72rem', padding: '0.2rem 0.5rem' }}
                              onClick={() => onSettleParticipant(split.id, p.friendId)}
                            >
                              Mark Settled
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
