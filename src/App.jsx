import { useEffect, useState } from 'react';
import { DollarSign, ShoppingBag, Users, Percent, Plus } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import StatCard from './components/StatCard';
import RevenueChart from './components/RevenueChart';
import OrdersTable from './components/OrdersTable';
import TopProducts from './components/TopProducts';
import AddProductModal from './components/AddProductModal';
import { ranges, series, products as seed } from './data/mockData';

const initialDark = () => {
  try { const saved = localStorage.getItem('theme'); if (saved) return saved === 'dark'; } catch { /* storage blocked */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

export default function App() {
  const [dark, setDark] = useState(initialDark);
  const [page, setPage] = useState('Dashboard');
  const [open, setOpen] = useState(false);
  const [mini, setMini] = useState(false);
  const [range, setRange] = useState('30 Days');
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState(seed);
  const [modal, setModal] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* storage blocked */ }
  }, [dark]);

  const [revenue, count, customers, rate] = ranges[range].kpi;
  const n = (v) => v.toLocaleString('en-US');
  // Searching from any page jumps back to the dashboard results
  const search = (v) => { setQuery(v); setPage('Dashboard'); };

  return (<>
    <Sidebar page={page} setPage={setPage} open={open} close={() => setOpen(false)} mini={mini} toggleMini={() => setMini(!mini)} />
    <div className={`transition-all ${mini ? 'lg:pl-[68px]' : 'lg:pl-60'}`}>
      <Navbar openMenu={() => setOpen(true)} dark={dark} toggleDark={() => setDark(!dark)} query={query} setQuery={search} />
      <main className="mx-auto max-w-[1600px] space-y-6 p-4 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><h1 className="text-2xl font-semibold tracking-tight">{page === 'Dashboard' ? 'Welcome back, SOHAIL' : page}</h1>
            <p className="muted">{page === 'Dashboard' ? 'Here is how your store is doing.' : 'This section is ready for your content.'}</p></div>
          <div className="flex flex-wrap gap-2">
            <div className="flex rounded-full border border-slate-200 p-1 dark:border-slate-700">{Object.keys(ranges).map((r) => <button key={r} onClick={() => setRange(r)} className={`btn !rounded-full !px-2.5 !py-1 ${range === r ? 'primary' : ''}`}>{r}</button>)}</div>
            <button className="btn primary" onClick={() => setModal(true)}><Plus size={16} />Add Product</button>
          </div>
        </div>
        {page === 'Dashboard' && <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard title="Total Revenue" value={`$${n(revenue)}.00`} trend={12.5} icon={DollarSign} />
            <StatCard title="Total Orders" value={n(count)} trend={8.2} icon={ShoppingBag} />
            <StatCard title="Active Customers" value={n(customers)} trend={18.7} icon={Users} />
            <StatCard title="Conversion Rate" value={`${rate}%`} trend={-1.1} icon={Percent} />
          </div>
          <RevenueChart data={series(range)} dark={dark} />
          <OrdersTable query={query} setQuery={setQuery} />
          <TopProducts products={products} />
        </>}
      </main>
    </div>
    {modal && <AddProductModal onClose={() => setModal(false)} onAdd={(p) => { setProducts((list) => [...list, p]); setModal(false); setPage('Dashboard'); }} />}
  </>);
}
