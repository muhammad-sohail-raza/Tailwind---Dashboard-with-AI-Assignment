export const ranges = {
  Today:      { kpi: [1842, 54, 318, 4.91], labels: ['9am','11am','1pm','3pm','5pm','7pm'] },
  '7 Days':   { kpi: [11420, 338, 1104, 4.74], labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] },
  '30 Days':  { kpi: [48295, 1428, 3842, 4.68], labels: ['Wk 1','Wk 2','Wk 3','Wk 4','Wk 5'] },
  'This Year':{ kpi: [562840, 16904, 21470, 4.52], labels: ['Jan','Mar','May','Jul','Sep','Nov'] },
};
// Splits the range total into points with a gentle upward wave
export const series = (name) => {
  const { kpi, labels } = ranges[name];
  const w = labels.map((_, i) => 1 + i * 0.12 + Math.sin(i * 2) * 0.2);
  const sum = w.reduce((a, b) => a + b, 0);
  return labels.map((label, i) => ({ label, Revenue: Math.round(kpi[0] * w[i] / sum), Orders: Math.round(kpi[1] * w[i] / sum) }));
};
const row = (id, customer, product, date, amount, payment, status) => ({ id, customer, product, date, amount, payment, status });
export const orders = [
  row('ORD-7821','Ayesha Khan','Wireless Headphones','Dec 23',189,'Paid','Completed'),
  row('ORD-7820','Daniel Reyes','Mechanical Keyboard','Dec 23',129,'Unpaid','Pending'),
  row('ORD-7819','Mei Tanaka','Smart Watch','Dec 22',249,'Paid','Processing'),
  row('ORD-7818','Omar Farooq','Leather Backpack','Dec 22',96,'Refunded','Cancelled'),
  row('ORD-7817','Sofia Rossi','Desk Lamp','Dec 21',54,'Paid','Completed'),
  row('ORD-7816','Liam Carter','Smart Watch','Dec 21',249,'Paid','Completed'),
];
export const products = [
  { name: 'Wireless Headphones', category: 'Electronics', stock: 72, sold: 412, price: 189 },
  { name: 'Smart Watch', category: 'Electronics', stock: 18, sold: 286, price: 249 },
  { name: 'Leather Backpack', category: 'Accessories', stock: 54, sold: 231, price: 96 },
  { name: 'Desk Lamp', category: 'Home', stock: 9, sold: 188, price: 54 },
];
export const categories = [['Electronics', 48], ['Accessories', 27], ['Home', 16], ['Apparel', 9]];
export const activity = [
  ['New order ORD-7821 placed', '4 min ago', 'bg-indigo-500'],
  ['Low stock: Desk Lamp (9% left)', '1 hr ago', 'bg-amber-500'],
  ['5-star review on Smart Watch', '3 hr ago', 'bg-emerald-500'],
];
