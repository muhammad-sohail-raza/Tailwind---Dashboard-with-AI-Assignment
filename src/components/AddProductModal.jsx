import { useState } from 'react';

export default function AddProductModal({ onClose, onAdd }) {
  const [f, setF] = useState({ name: '', category: '', price: '', stock: '' });
  const [errors, setErrors] = useState({});
  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!f.name.trim()) err.name = 'Enter a product name';
    if (!f.category.trim()) err.category = 'Enter a category';
    if (!(Number(f.price) > 0)) err.price = 'Price must be above 0';
    if (f.stock === '' || !Number.isInteger(Number(f.stock)) || Number(f.stock) < 0) err.stock = 'Use a whole number, 0 or more';
    setErrors(err);
    if (!Object.keys(err).length) onAdd({ id: Date.now(), name: f.name.trim(), category: f.category.trim(), price: Number(f.price), stock: Number(f.stock), sold: 0 });
  };
  return (<div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm" onKeyDown={(e) => e.key === 'Escape' && onClose()}>
    <form noValidate onSubmit={submit} role="dialog" aria-label="Add product" className="card w-full max-w-md space-y-3 !p-6 shadow-2xl">
      <h2 className="text-lg font-semibold">Add product</h2>
      {Object.keys(f).map((k, i) => <label key={k} className="block text-sm capitalize">{k}
        <input autoFocus={i === 0} className="field mt-1" type={k === 'price' || k === 'stock' ? 'number' : 'text'} value={f[k]} aria-invalid={!!errors[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
        {errors[k] && <span className="normal-case text-rose-600 dark:text-rose-400">{errors[k]}</span>}</label>)}
      <div className="flex justify-end gap-2 pt-2"><button type="button" className="btn" onClick={onClose}>Cancel</button><button className="btn primary">Add product</button></div>
    </form>
  </div>);
}
