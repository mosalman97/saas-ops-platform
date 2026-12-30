'use client';

import { Suspense, useMemo, use } from 'react';
import { useQuery } from '@tanstack/react-query';
import KpiCard from '@/components/KpiCard';
import { fetchOrders, type OrderStatus } from '@/lib/mock-orders';
import { useDashboard } from '@/stores/useDashboard';

const statusStyles: Record<OrderStatus, string> = {
  completed:
    'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
  pending:
    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  processing:
    'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
};

function KpiSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="h-3 w-20 rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="mt-3 h-6 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="mt-2 h-3 w-32 rounded bg-zinc-100 dark:bg-zinc-800/60" />
    </div>
  );
}

function delay(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

// Stable promise refs so Suspense doesn't re-trigger on re-render
const delayPromises = new Map<number, Promise<void>>();
function getDelay(ms: number) {
  if (!delayPromises.has(ms)) delayPromises.set(ms, delay(ms));
  return delayPromises.get(ms)!;
}

function DelayedKpi({
  delayMs,
  children,
}: {
  delayMs: number;
  children: React.ReactNode;
}) {
  use(getDelay(delayMs));
  return <>{children}</>;
}

export default function DashboardPage() {
  const { statusFilter, sortKey, sortAsc, setStatusFilter, toggleSort } =
    useDashboard();

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: fetchOrders,
  });

  const filtered = useMemo(() => {
    const list =
      statusFilter === 'all'
        ? orders
        : orders.filter((o) => o.status === statusFilter);
    return [...list].sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'amount') cmp = a.amount - b.amount;
      else if (sortKey === 'date') cmp = a.date.localeCompare(b.date);
      else cmp = a.customer.localeCompare(b.customer);
      return sortAsc ? cmp : -cmp;
    });
  }, [orders, statusFilter, sortKey, sortAsc]);

  const arrow = (key: string) =>
    sortKey === key ? (sortAsc ? ' ↑' : ' ↓') : '';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500">Overview and main metrics.</p>
      </div>

      {isLoading ? (
        <>
          {/* skeleton KPI cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="h-3 w-20 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="mt-3 h-6 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="mt-2 h-3 w-32 rounded bg-zinc-100 dark:bg-zinc-800/60" />
              </div>
            ))}
          </div>

          {/* skeleton table */}
          <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
            <div className="flex gap-4 border-b border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900">
              {[56, 80, 48, 56, 64].map((w, i) => (
                <div
                  key={i}
                  className="h-3 rounded bg-zinc-200 dark:bg-zinc-800"
                  style={{ width: w }}
                />
              ))}
            </div>
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-4 border-b border-zinc-100 px-4 py-4 last:border-0 animate-pulse dark:border-zinc-800"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="h-3 w-16 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-3 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-3 w-14 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-5 w-16 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-3 w-20 rounded bg-zinc-100 dark:bg-zinc-800/60" />
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Suspense fallback={<KpiSkeleton />}>
              <DelayedKpi delayMs={10_000}>
                <KpiCard
                  title="Revenue"
                  value="$2,987"
                  change="+12.5% from last month"
                  trend="up"
                />
              </DelayedKpi>
            </Suspense>
            <Suspense fallback={<KpiSkeleton />}>
              <DelayedKpi delayMs={5_000}>
                <KpiCard
                  title="Orders"
                  value={orders.length}
                  change="+3 from last week"
                  trend="up"
                />
              </DelayedKpi>
            </Suspense>
            <Suspense fallback={<KpiSkeleton />}>
              <DelayedKpi delayMs={7_000}>
                <KpiCard
                  title="Customers"
                  value="1,204"
                  change="+8.1% from last month"
                  trend="up"
                />
              </DelayedKpi>
            </Suspense>
            <Suspense fallback={<KpiSkeleton />}>
              <DelayedKpi delayMs={3_000}>
                <KpiCard
                  title="Cancelled"
                  value={orders.filter((o) => o.status === 'cancelled').length}
                  change="−2 from last week"
                  trend="down"
                />
              </DelayedKpi>
            </Suspense>
          </div>

          {/* table header + filter */}
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Orders</h2>
            <div className="flex items-center gap-2">
              {(
                [
                  'all',
                  'completed',
                  'pending',
                  'processing',
                  'cancelled',
                ] as const
              ).map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`rounded-md px-2.5 py-1 text-xs capitalize transition-colors ${
                    statusFilter === s
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900">
                <tr>
                  <th className="px-4 py-3 font-medium">Order</th>
                  <th
                    className="cursor-pointer px-4 py-3 font-medium select-none"
                    onClick={() => toggleSort('customer')}
                  >
                    Customer{arrow('customer')}
                  </th>
                  <th
                    className="cursor-pointer px-4 py-3 font-medium select-none"
                    onClick={() => toggleSort('amount')}
                  >
                    Amount{arrow('amount')}
                  </th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th
                    className="cursor-pointer px-4 py-3 font-medium select-none"
                    onClick={() => toggleSort('date')}
                  >
                    Date{arrow('date')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((o) => (
                  <tr
                    key={o.id}
                    className="border-b border-zinc-100 last:border-0 dark:border-zinc-800"
                  >
                    <td className="px-4 py-3 font-medium">{o.id}</td>
                    <td className="px-4 py-3">{o.customer}</td>
                    <td className="px-4 py-3">${o.amount.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-xs capitalize ${statusStyles[o.status]}`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-zinc-500">{o.date}</td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-6 text-center text-zinc-400"
                    >
                      No orders match.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
