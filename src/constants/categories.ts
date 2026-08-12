export interface CategoryDef {
  id: string;
  label: string;
  iconName: string;
  color: string;
}

export const CATEGORIES: CategoryDef[] = [
  { id: 'food_canteen', label: 'Food & Canteen', iconName: 'Utensils', color: '#F59E0B' },
  { id: 'hostel_mess', label: 'Hostel & Mess', iconName: 'Home', color: '#3B82F6' },
  { id: 'books_xerox', label: 'Books & Xerox', iconName: 'BookOpen', color: '#10B981' },
  { id: 'fun_outings', label: 'Fun & Outings', iconName: 'Film', color: '#EC4899' },
  { id: 'travel', label: 'Travel & Transport', iconName: 'Car', color: '#8B5CF6' },
  { id: 'other', label: 'Other Expenses', iconName: 'MoreHorizontal', color: '#6B7280' },
];

export function getCategoryColor(catId: string): string {
  const found = CATEGORIES.find(c => c.id === catId);
  return found ? found.color : '#6B7280';
}

export function getCategoryLabel(catId: string): string {
  const found = CATEGORIES.find(c => c.id === catId);
  return found ? found.label : catId;
}
