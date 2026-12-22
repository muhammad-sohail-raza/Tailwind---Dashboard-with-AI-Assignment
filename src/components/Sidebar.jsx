import { LayoutDashboard, ShoppingBag, Package, Users, BarChart3, Settings, PanelLeft, Store } from 'lucide-react';
const items = [['Dashboard', LayoutDashboard], ['Orders', ShoppingBag], ['Products', Package], ['Customers', Users], ['Analytics', BarChart3], ['Settings', Settings]];

export default function Sidebar({ page, setPage, open, close, mini, toggleMini }) {
  const hide = mini ? 'lg:hidden' : '';
  return (<>
    {open && <div onClick={close} className="fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-sm lg:hidden" />}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col gap-1 border-r border-slate-200 bg-white p-3 transition-all dark:border-slate-700 dark:bg-slate-900 lg:visible lg:translate-x-0 ${open ? '' : 'invisible -translate-x-full'} ${mini ? 'lg:w-[68px]' : ''}`}>
      <div className="mb-4 flex items-center gap-3 px-2 py-2 font-semibold"><Store className="shrink-0 text-indigo-500" /><span className={hide}>Shop Admin</span></div>
      {items.map(([name, Icon]) => (
        <button key={name} title={name} aria-label={name} onClick={() => { setPage(name); close(); }}
          className={`btn !justify-start !gap-3 ${page === name ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200' : 'text-slate-600 dark:text-slate-300'}`}>
          <Icon size={18} className="shrink-0" /><span className={hide}>{name}</span>
          {page === name && <i className={`ml-auto h-1.5 w-1.5 rounded-full bg-indigo-500 ${hide}`} />}
        </button>))}
      <button onClick={toggleMini} aria-label="Collapse sidebar" className="btn mt-auto hidden lg:flex"><PanelLeft size={18} /></button>
    </aside>
  </>);
}
