import { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { categories } from '../data/mockData';

export default function RevenueChart({ data, dark }) {
  const [tab, setTab] = useState('Revenue');
  const tick = { fill: dark ? '#94a3b8' : '#64748b', fontSize: 12 };
  return (<div className="grid gap-4 xl:grid-cols-12">
    <section className="card min-w-0 xl:col-span-8">
      <div className="mb-4 flex justify-between"><h2 className="font-semibold">Performance</h2>
        <div className="flex gap-1">{['Revenue', 'Orders'].map((t) => <button key={t} onClick={() => setTab(t)} className={`btn !py-1 ${tab === t ? 'primary' : ''}`}>{t}</button>)}</div>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data}>
          <defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6366f1" stopOpacity={0.35} /><stop offset="1" stopColor="#6366f1" stopOpacity={0} /></linearGradient></defs>
          <CartesianGrid vertical={false} stroke={dark ? '#334155' : '#e2e8f0'} />
          <XAxis dataKey="label" tick={tick} axisLine={false} tickLine={false} />
          <YAxis tick={tick} axisLine={false} tickLine={false} width={48} tickFormatter={(v) => (v >= 1000 ? `${Math.round(v / 1000)}k` : v)} />
          <Tooltip formatter={(v) => (tab === 'Revenue' ? `$${v.toLocaleString('en-US')}` : v.toLocaleString('en-US'))}
            contentStyle={{ background: dark ? '#0f172a' : '#fff', border: `1px solid ${dark ? '#334155' : '#e2e8f0'}`, borderRadius: 8 }} />
          <Area type="monotone" dataKey={tab} stroke="#6366f1" strokeWidth={2.5} fill="url(#fill)" />
        </AreaChart>
      </ResponsiveContainer>
    </section>
    <section className="card xl:col-span-4"><h2 className="mb-5 font-semibold">Sales by category</h2>
      {categories.map(([name, pct]) => <div key={name} className="mb-5">
        <div className="mb-1.5 flex justify-between text-sm"><span>{name}</span><span className="muted">{pct}%</span></div>
        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-700"><div className="h-2 rounded-full bg-indigo-500" style={{ width: `${pct}%` }} /></div>
      </div>)}
    </section>
  </div>);
}
