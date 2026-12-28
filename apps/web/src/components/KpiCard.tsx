type KpiCardProps = {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
};

export default function KpiCard({ title, value, change, trend }: KpiCardProps) {
  const trendColor =
    trend === 'up'
      ? 'text-emerald-600 dark:text-emerald-400'
      : trend === 'down'
        ? 'text-red-600 dark:text-red-400'
        : 'text-zinc-500';

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
      <p className="text-sm text-zinc-500">{title}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
      {change && (
        <p className={`mt-1 text-xs ${trendColor}`}>{change}</p>
      )}
    </div>
  );
}
