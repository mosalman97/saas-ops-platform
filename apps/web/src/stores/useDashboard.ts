import { create } from 'zustand';
import type { OrderStatus } from '@/lib/mock-orders';

type SortKey = 'amount' | 'date' | 'customer';

type DashboardState = {
  statusFilter: OrderStatus | 'all';
  sortKey: SortKey;
  sortAsc: boolean;
  setStatusFilter: (status: OrderStatus | 'all') => void;
  toggleSort: (key: SortKey) => void;
};

export const useDashboard = create<DashboardState>((set, get) => ({
  statusFilter: 'all',
  sortKey: 'date',
  sortAsc: false,
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  toggleSort: (key) => {
    const { sortKey, sortAsc } = get();
    if (sortKey === key) set({ sortAsc: !sortAsc });
    else set({ sortKey: key, sortAsc: false });
  },
}));
