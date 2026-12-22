import { useEffect, useRef, useState } from 'react';
import { Menu, Search, Sun, Moon, Bell } from 'lucide-react';
import { activity } from '../data/mockData';

export default function Navbar({ openMenu, dark, toggleDark, query, setQuery }) {
  const [pop, setPop] = useState(null);
  const [unread, setUnread] = useState(true);
  const input = useRef(null);
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); input.current.focus(); }
      if (e.key === 'Escape') setPop(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const menu = 'card absolute right-0 top-12 z-30 w-64 !p-2 shadow-xl';
  return (
    <header className="sticky top-0 z-20 flex items-center gap-2 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      <button className="btn lg:hidden" onClick={openMenu} aria-label="Open menu"><Menu size={18} /></button>
      <label className="relative min-w-0 max-w-md flex-1">
        <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
        <input ref={input} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search orders" aria-label="Search orders" className="field !pl-9 sm:!pr-14" />
        <kbd className="muted absolute right-3 top-2 hidden !text-xs sm:block">⌘K</kbd>
      </label>
      <div className="relative ml-auto flex items-center gap-1">
        <button className="btn" onClick={toggleDark} aria-label="Toggle theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
        <button className="btn relative" aria-label="Notifications" onClick={() => { setPop(pop === 'bell' ? null : 'bell'); setUnread(false); }}>
          <Bell size={18} />{unread && <i className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500" />}
        </button>
        <button className="btn !h-9 !w-9 rounded-full bg-indigo-600 !p-0 text-white dark:hover:bg-indigo-500" aria-label="Account" onClick={() => setPop(pop === 'me' ? null : 'me')}>SA</button>
        {pop === 'bell' && <div className={menu}>{activity.map(([t, time]) => <div key={t} className="p-2 text-sm">{t}<div className="muted !text-xs">{time}</div></div>)}</div>}
        {pop === 'me' && <div className={menu}><p className="p-2 text-sm font-medium">Sara Ahmed</p><p className="muted px-2 pb-2">sara@shop.example</p></div>}
      </div>
    </header>);
}
