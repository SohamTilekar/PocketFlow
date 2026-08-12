export interface CategoryLimit {
  categoryId: string;
  limitAmount: number;
}

export interface BudgetConfig {
  monthlyStipend: number;
  savingsAllocation: number;
  categoryLimits: CategoryLimit[];
}

export interface ExpenseItem {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string; // YYYY-MM-DD
  paymentMode: 'upi' | 'cash' | 'card' | 'other';
  notes?: string;
}

export interface Friend {
  id: string;
  name: string;
  upiId?: string;
  phone?: string;
  trustScore?: number; // 1 to 5
  avatarColor?: string;
}

export interface SplitParticipant {
  friendId: string; // 'self' or friend id
  shareAmount: number;
  settled: boolean;
}

export interface SplitItem {
  id: string;
  title: string;
  totalAmount: number;
  paidByFriendId: string; // 'self' or friend id
  date: string; // YYYY-MM-DD
  participants: SplitParticipant[];
  notes?: string;
}

export interface SavingsGoal {
  id: string;
  title: string;
  targetAmount: number;
  savedAmount: number;
  category?: string;
  targetDate?: string;
}

export interface VaultData {
  version: number;
  lastSyncedAt: string;
  budget: BudgetConfig;
  friends: Friend[];
  expenses: ExpenseItem[];
  splits: SplitItem[];
  savingsGoals: SavingsGoal[];
}
