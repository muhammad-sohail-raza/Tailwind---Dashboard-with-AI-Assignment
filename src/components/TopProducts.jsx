import { Package } from 'lucide-react';
import { activity } from '../data/mockData';

export default function TopProducts({ products }) {
  return (<div className="grid gap-4 lg:grid-cols-2">
    <section className="card"><h2 className="mb-3 font-semibold">Top selling products</h2>
      {[...products].sort((a, b) => b.sold - a.sold).map((p) => <div key={p.id ?? p.name} className="flex items-center gap-3 py-3">
        <span className="rounded-lg bg-indigo-50 p-2 text-indigo-500 dark:bg-indigo-500/20"><Package size={18} /></span>
        <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{p.name}</p><p className="muted !text-xs">{p.category}, {p.stock} in stock</p>
          <div className="mt-1 h-1.5 rounded-full bg-slate-100 dark:bg-slate-700"><div className={`h-1.5 rounded-full ${p.stock < 20 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${Math.min(p.stock, 100)}%` }} /></div></div>
        <div className="text-right text-sm"><p className="font-medium">${(p.sold * p.price).toLocaleString('en-US')}</p><p className="muted !text-xs">{p.sold} sold</p></div>
      </div>)}
    </section>
    <section className="card"><h2 className="mb-5 font-semibold">Recent activity</h2>
      <ol className="ml-1 border-l border-slate-200 dark:border-slate-700">{activity.map(([text, time, color]) => <li key={text} className="relative pb-6 pl-5">
        <i className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ${color}`} /><p className="text-sm">{text}</p><p className="muted !text-xs">{time}</p></li>)}</ol>
    </section>
  </div>);
}
