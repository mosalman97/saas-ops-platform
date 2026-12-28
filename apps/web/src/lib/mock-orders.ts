export type OrderStatus = 'completed' | 'pending' | 'cancelled' | 'processing';

export type Order = {
  id: string;
  customer: string;
  amount: number;
  status: OrderStatus;
  date: string;
};

const orders: Order[] = [
  {
    id: 'ORD-001',
    customer: 'Alice Martin',
    amount: 240,
    status: 'completed',
    date: '2026-12-28',
  },
  {
    id: 'ORD-002',
    customer: 'Bob Chen',
    amount: 125,
    status: 'pending',
    date: '2026-12-27',
  },
  {
    id: 'ORD-003',
    customer: 'Carol Davis',
    amount: 890,
    status: 'processing',
    date: '2026-12-27',
  },
  {
    id: 'ORD-004',
    customer: 'Dan Wilson',
    amount: 55,
    status: 'cancelled',
    date: '2026-12-26',
  },
  {
    id: 'ORD-005',
    customer: 'Eve Thomas',
    amount: 310,
    status: 'completed',
    date: '2026-12-26',
  },
  {
    id: 'ORD-006',
    customer: 'Frank Lee',
    amount: 475,
    status: 'completed',
    date: '2026-12-25',
  },
  {
    id: 'ORD-007',
    customer: 'Grace Kim',
    amount: 162,
    status: 'pending',
    date: '2026-12-25',
  },
  {
    id: 'ORD-008',
    customer: 'Hank Patel',
    amount: 730,
    status: 'processing',
    date: '2026-12-24',
  },
];

// shortcut: returns static data with fake delay, swap for real apiFetch when API exists
export async function fetchOrders(): Promise<Order[]> {
  await new Promise((r) => setTimeout(r, 800));
  return orders;
}
