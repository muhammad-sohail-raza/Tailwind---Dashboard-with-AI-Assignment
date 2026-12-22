import { TrendingUp, TrendingDown } from 'lucide-react';
export default function StatCard({ title, value, trend, icon: Icon }) {
  const up = trend >= 0, Arrow = up ? TrendingUp : TrendingDown;
  return (
    <div className="card transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-500/10">
      <div className="flex items-center justify-between"><span className="muted">{title}</span><Icon size={18} className="text-indigo-500" /></div>
      <p className="mt-3 text-2xl font-semibold tabular-nums tracking-tight">{value}</p>
      <span className={`mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${up ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300' : 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300'}`}>
        <Arrow size={12} />{up ? '+' : ''}{trend}%
      </span>
    </div>);
}
