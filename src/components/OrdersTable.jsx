import { useEffect, useState } from 'react';
import { X, SearchX, Search } from 'lucide-react';
import { orders } from '../data/mockData';
const tone = {
  Completed: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
  Pending: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
  Processing: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300',
  Cancelled: 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300',
};
const Pill = ({ s }) => <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tone[s]}`}>{s}</span>;
const Avatar = ({ name }) => <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-200 text-xs font-semibold dark:bg-slate-700">{name.split(' ').map((w) => w[0]).join('')}</span>;

export default function OrdersTable({ query, setQuery }) {
  const [status, setStatus] = useState('All');
  const [active, setActive] = useState(null);
  const q = query.trim().toLowerCase();
  const rows = orders.filter((o) => (status === 'All' || o.status === status) && `${o.id} ${o.customer}`.toLowerCase().includes(q));
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setActive(null);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);
  return (<section className="card min-w-0">
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 className="font-semibold">Recent orders</h2>
      <label className="relative"><Search size={15} className="absolute left-3 top-2.5 text-slate-400" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Customer or order ID" aria-label="Filter orders" className="field !pl-9" /></label>
      <div className="flex w-full gap-1 overflow-x-auto">{['All', ...Object.keys(tone)].map((s) => <button key={s} onClick={() => setStatus(s)} className={`btn ${status === s ? 'primary' : ''}`}>{s}</button>)}</div>
    </div>
    <div className="overflow-x-auto"><table className="w-full whitespace-nowrap text-left text-sm">
      <thead className="muted"><tr>{['Order ID', 'Customer', 'Product', 'Date', 'Amount', 'Payment', 'Status', 'Actions'].map((h) => <th key={h} className="p-3 font-medium">{h}</th>)}</tr></thead>
      <tbody>{rows.map((o) => <tr key={o.id} onClick={() => setActive(o)} className="cursor-pointer border-t border-slate-200 transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/40">
        <td className="p-3 font-medium">{o.id}</td><td className="p-3"><span className="flex items-center gap-2"><Avatar name={o.customer} />{o.customer}</span></td>
        <td className="p-3">{o.product}</td><td className="p-3">{o.date}</td><td className="p-3 tabular-nums">${o.amount.toFixed(2)}</td><td className="p-3">{o.payment}</td>
        <td className="p-3"><Pill s={o.status} /></td><td className="p-3"><button className="btn text-indigo-600 dark:text-indigo-300">View details</button></td>
      </tr>)}</tbody>
    </table></div>
    {!rows.length && <div className="py-10 text-center"><SearchX className="mx-auto mb-2 text-slate-400" /><p className="muted">No orders match these filters.</p>
      <button className="btn primary mt-3" onClick={() => { setQuery(''); setStatus('All'); }}>Clear filters</button></div>}
    {active && <div className="fixed inset-0 z-50 bg-slate-950/50" onClick={() => setActive(null)}>
      <aside role="dialog" aria-label="Order details" onClick={(e) => e.stopPropagation()} className="ml-auto h-full w-full max-w-sm overflow-y-auto bg-white p-6 shadow-2xl dark:bg-slate-800">
        <div className="mb-6 flex items-center justify-between"><h3 className="text-lg font-semibold">{active.id}</h3><button className="btn" aria-label="Close" onClick={() => setActive(null)}><X size={18} /></button></div>
        <Pill s={active.status} />
        <dl className="mt-4">{['customer', 'product', 'date', 'amount', 'payment'].map((k) => <div key={k} className="flex justify-between border-b border-slate-200 py-3 text-sm dark:border-slate-700">
          <dt className="muted capitalize">{k}</dt><dd>{k === 'amount' ? `$${active[k].toFixed(2)}` : active[k]}</dd></div>)}</dl>
      </aside>
    </div>}
  </section>);
}
