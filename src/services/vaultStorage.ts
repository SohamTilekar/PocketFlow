import { VaultData, ExpenseItem, Friend, SplitItem, SavingsGoal, BudgetConfig } from '../types';

export interface FileEntry {
  path: string;
  content: string;
}

const MODULAR_VAULT_PREFIX = 'khata_vault_files_v2:';
const CONFIG_KEY = `${MODULAR_VAULT_PREFIX}config.json`;

let activeDirectoryHandle: any = null;

// Safe JSON parser to handle partial or corrupted Syncthing transfer files
export function safeParseJson<T>(rawContent: string, fallback: T | null = null): T | null {
  try {
    if (!rawContent || rawContent.trim() === '') return fallback;
    const parsed = JSON.parse(rawContent);
    return parsed as T;
  } catch (err) {
    console.warn('Skipping corrupted or partially transferred file by Syncthing:', err);
    return fallback;
  }
}

// Initial Sample Data Generator
const SAMPLE_CONFIG: BudgetConfig = {
  monthlyStipend: 6000,
  savingsAllocation: 1000,
  categoryLimits: [
    { categoryId: 'food_canteen', limitAmount: 1800 },
    { categoryId: 'hostel_mess', limitAmount: 2500 },
    { categoryId: 'books_xerox', limitAmount: 600 },
    { categoryId: 'fun_outings', limitAmount: 1000 },
  ],
};

const SAMPLE_FRIENDS: Friend[] = [
  { id: 'f1', name: 'Rahul (Room 102)', upiId: 'rahul102@okicici', phone: '9876543210', trustScore: 5, avatarColor: '#F59E0B' },
  { id: 'f2', name: 'Sneha (Xerox Group)', upiId: 'sneha@oksbi', phone: '9812345678', trustScore: 5, avatarColor: '#EC4899' },
  { id: 'f3', name: 'Aniket (Night Canteen)', upiId: 'aniket@paytm', phone: '9765432109', trustScore: 4, avatarColor: '#3B82F6' },
];

const SAMPLE_EXPENSES: ExpenseItem[] = [
  { id: 'e1', title: 'Special Chai & Maskabun', amount: 35, category: 'food_canteen', date: new Date().toISOString().split('T')[0], paymentMode: 'upi', notes: 'Evening break with Rahul' },
  { id: 'e2', title: 'Operating Systems Journal Xerox', amount: 140, category: 'books_xerox', date: new Date().toISOString().split('T')[0], paymentMode: 'cash', notes: '70 pages double side' },
  { id: 'e3', title: 'Monthly Mess Advance Share', amount: 1800, category: 'hostel_mess', date: new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0], paymentMode: 'upi', notes: 'Paid directly to Mess Kaka' },
  { id: 'e4', title: 'Weekend Movie Ticket', amount: 220, category: 'fun_outings', date: new Date(Date.now() - 86400000 * 5).toISOString().split('T')[0], paymentMode: 'upi' },
];

const SAMPLE_SPLITS: SplitItem[] = [
  {
    id: 's1',
    title: 'Night Canteen Paratha & Cold Coffee',
    totalAmount: 240,
    paidByFriendId: 'self',
    date: new Date().toISOString().split('T')[0],
    participants: [
      { friendId: 'self', shareAmount: 80, settled: true },
      { friendId: 'f1', shareAmount: 80, settled: false },
      { friendId: 'f3', shareAmount: 80, settled: false },
    ],
    notes: 'Equal split share',
  },
  {
    id: 's2',
    title: 'Lab Manual Binding & Photocopy',
    totalAmount: 180,
    paidByFriendId: 'f2',
    date: new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0],
    participants: [
      { friendId: 'self', shareAmount: 90, settled: false },
      { friendId: 'f2', shareAmount: 90, settled: true },
    ],
  },
];

const SAMPLE_SAVINGS: SavingsGoal[] = [
  { id: 'g1', title: 'Goa Trip College Break', targetAmount: 4000, savedAmount: 1500, category: 'Travel' },
  { id: 'g2', title: 'Mechanical Keyboard / Tech', targetAmount: 2500, savedAmount: 1200, category: 'Gadgets' },
];

// Initialize Modular Storage if empty
export function initModularStorageIfEmpty(): void {
  const hasConfig = localStorage.getItem(CONFIG_KEY);
  if (hasConfig) return;

  // Save Config
  localStorage.setItem(CONFIG_KEY, JSON.stringify(SAMPLE_CONFIG, null, 2));

  // Save Friends
  SAMPLE_FRIENDS.forEach(f => {
    localStorage.setItem(`${MODULAR_VAULT_PREFIX}friends/f_${f.id}.json`, JSON.stringify(f, null, 2));
  });

  // Save Expenses
  SAMPLE_EXPENSES.forEach(e => {
    const monthDir = e.date.substring(0, 7);
    localStorage.setItem(`${MODULAR_VAULT_PREFIX}expenses/${monthDir}/exp_${e.id}.json`, JSON.stringify(e, null, 2));
  });

  // Save Splits
  SAMPLE_SPLITS.forEach(s => {
    localStorage.setItem(`${MODULAR_VAULT_PREFIX}splits/split_${s.id}.json`, JSON.stringify(s, null, 2));
  });

  // Save Savings
  SAMPLE_SAVINGS.forEach(g => {
    localStorage.setItem(`${MODULAR_VAULT_PREFIX}savings/goal_${g.id}.json`, JSON.stringify(g, null, 2));
  });
}

// Native Directory Picker for direct file system access
export async function selectLocalVaultFolder(): Promise<{ success: boolean; folderName?: string; count?: number; error?: string }> {
  try {
    if (!('showDirectoryPicker' in window)) {
      return { success: false, error: 'Directory picker API is not supported in this browser window.' };
    }

    activeDirectoryHandle = await (window as any).showDirectoryPicker({
      mode: 'readwrite',
    });

    if (!activeDirectoryHandle) return { success: false, error: 'No directory selected.' };

    const loadedFiles: FileEntry[] = [];
    
    // Recursive file scanner
    async function scanDirectory(dirHandle: any, relativePrefix: string = '') {
      for await (const entry of dirHandle.values()) {
        if (entry.kind === 'file' && entry.name.endsWith('.json')) {
          const file = await entry.getFile();
          const content = await file.text();
          loadedFiles.push({ path: `${relativePrefix}${entry.name}`, content });
        } else if (entry.kind === 'directory') {
          await scanDirectory(entry, `${relativePrefix}${entry.name}/`);
        }
      }
    }

    await scanDirectory(activeDirectoryHandle);

    if (loadedFiles.length > 0) {
      importVaultFiles(loadedFiles);
    }

    // Store active folder name in localStorage for display
    localStorage.setItem(`${MODULAR_VAULT_PREFIX}active_folder_name`, activeDirectoryHandle.name);

    return {
      success: true,
      folderName: activeDirectoryHandle.name,
      count: loadedFiles.length,
    };
  } catch (err: any) {
    if (err.name === 'AbortError') {
      return { success: false, error: 'Folder selection was cancelled.' };
    }
    return { success: false, error: err.message || 'Could not select folder.' };
  }
}

export function getActiveFolderName(): string | null {
  return localStorage.getItem(`${MODULAR_VAULT_PREFIX}active_folder_name`);
}

// Load entire Modular Vault state gracefully
export function loadModularVault(): VaultData {
  initModularStorageIfEmpty();

  const configRaw = localStorage.getItem(CONFIG_KEY);
  const budget = safeParseJson<BudgetConfig>(configRaw || '') || SAMPLE_CONFIG;

  const friends: Friend[] = [];
  const expenses: ExpenseItem[] = [];
  const splits: SplitItem[] = [];
  const savingsGoals: SavingsGoal[] = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key || !key.startsWith(MODULAR_VAULT_PREFIX)) continue;

    const raw = localStorage.getItem(key) || '';
    
    // Ignore Syncthing temp or conflict files if marked
    if (key.includes('.sync-conflict') || key.includes('.syncthing.')) continue;

    if (key.startsWith(`${MODULAR_VAULT_PREFIX}friends/`)) {
      const friend = safeParseJson<Friend>(raw);
      if (friend && friend.id && friend.name) friends.push(friend);
    } else if (key.startsWith(`${MODULAR_VAULT_PREFIX}expenses/`)) {
      const exp = safeParseJson<ExpenseItem>(raw);
      if (exp && exp.id && exp.amount) expenses.push(exp);
    } else if (key.startsWith(`${MODULAR_VAULT_PREFIX}splits/`)) {
      const split = safeParseJson<SplitItem>(raw);
      if (split && split.id && split.totalAmount) splits.push(split);
    } else if (key.startsWith(`${MODULAR_VAULT_PREFIX}savings/`)) {
      const goal = safeParseJson<SavingsGoal>(raw);
      if (goal && goal.id && goal.targetAmount) savingsGoals.push(goal);
    }
  }

  // Sort expenses newest first
  expenses.sort((a, b) => b.date.localeCompare(a.date));

  return {
    version: 2,
    lastSyncedAt: new Date().toISOString(),
    budget,
    friends,
    expenses,
    splits,
    savingsGoals,
  };
}

// Modular Persistence Mutations (Atomically writes individual files!)
export function saveBudgetConfig(config: BudgetConfig): void {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config, null, 2));
}

export function saveExpenseFile(item: ExpenseItem): void {
  const monthDir = item.date.substring(0, 7);
  const key = `${MODULAR_VAULT_PREFIX}expenses/${monthDir}/exp_${item.id}.json`;
  localStorage.setItem(key, JSON.stringify(item, null, 2));
}

export function deleteExpenseFile(id: string): void {
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i);
    if (key && key.startsWith(`${MODULAR_VAULT_PREFIX}expenses/`) && key.endsWith(`exp_${id}.json`)) {
      localStorage.removeItem(key);
    }
  }
}

export function saveFriendFile(friend: Friend): void {
  const key = `${MODULAR_VAULT_PREFIX}friends/f_${friend.id}.json`;
  localStorage.setItem(key, JSON.stringify(friend, null, 2));
}

export function saveSplitFile(split: SplitItem): void {
  const key = `${MODULAR_VAULT_PREFIX}splits/split_${split.id}.json`;
  localStorage.setItem(key, JSON.stringify(split, null, 2));
}

export function saveSavingsFile(goal: SavingsGoal): void {
  const key = `${MODULAR_VAULT_PREFIX}savings/goal_${goal.id}.json`;
  localStorage.setItem(key, JSON.stringify(goal, null, 2));
}

// Export Vault Folder as a collection of modular files
export function getAllVaultFiles(): FileEntry[] {
  const files: FileEntry[] = [];
  
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key || !key.startsWith(MODULAR_VAULT_PREFIX) || key.endsWith('active_folder_name')) continue;
    
    const relativePath = key.replace(MODULAR_VAULT_PREFIX, '');
    const content = localStorage.getItem(key) || '';
    files.push({ path: relativePath, content });
  }

  return files;
}

// Import Vault Folder Files (Safely parses & writes file by file)
export function importVaultFiles(fileEntries: FileEntry[]): number {
  let importedCount = 0;
  fileEntries.forEach(({ path, content }) => {
    const valid = safeParseJson(content);
    if (valid !== null) {
      const cleanPath = path.startsWith('/') ? path.slice(1) : path;
      const key = `${MODULAR_VAULT_PREFIX}${cleanPath}`;
      localStorage.setItem(key, content);
      importedCount++;
    }
  });
  return importedCount;
}

// Clear and reset to sample data
export function resetModularVault(): void {
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i);
    if (key && key.startsWith(MODULAR_VAULT_PREFIX)) {
      localStorage.removeItem(key);
    }
  }
  initModularStorageIfEmpty();
}
