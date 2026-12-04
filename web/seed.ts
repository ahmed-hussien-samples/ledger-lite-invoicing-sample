import { addUsers, day, put } from './shared/seedutil.ts';
export async function seed(db: any, ctx0: any) {
  const ctx = { ...ctx0, db };
  await addUsers(ctx, [['Nour Admin', 'admin@demo.test', 'admin'], ['Amal Accountant', 'accountant@demo.test', 'accountant'], ['Sami Staff', 'staff@demo.test', 'staff'], ['Vera Viewer', 'viewer@demo.test', 'viewer']]);
  const C = [['Delta Trading', '+201000000011', '312-455-901'], ['Nile Clinics', '+201000000012', '288-110-342'], ['Alex Foods', '+201000000013', '401-779-120'], ['Cairo Print', '+201000000014', ''], ['Sun Travel', '+201000000015', '355-902-671']];
  const c: number[] = [];
  for (const [name, phone, tax_id] of C) c.push((await put(ctx, 'customers', { name, phone, tax_id, email: name.split(' ')[0].toLowerCase() + '@example.test', address: 'Sample address, Egypt' }))!);
  const inv: [number, number, string, number, number, [string, number, number][]][] = [
    [0, -95, 'paid', 0, 1, [['Consulting', 10, 1500], ['Setup', 1, 4000]]],
    [1, -80, 'paid', 0, 1, [['Monthly service', 3, 6000]]],
    [2, -62, 'paid', 0, 1, [['Supplies order', 40, 250]]],
    [0, -48, 'paid', 0, 1, [['Monthly service', 1, 9000]]],
    [3, -35, 'overdue', 2000, 0, [['Printing job', 5, 1800]]],
    [4, -20, 'sent', 0, 0, [['Booking system', 1, 22000]]],
    [1, -12, 'sent', 5000, 0, [['Monthly service', 2, 6000], ['Training', 1, 3500]]],
    [2, -6, 'sent', 0, 0, [['Supplies order', 60, 250]]],
    [0, -2, 'draft', 0, 0, [['Consulting', 6, 1500]]],
    [3, -50, 'void', 0, 0, [['Duplicate entry', 1, 1000]]],
  ];
  let n = 1;
  for (const [ci, d, status, paid, full, items] of inv) {
    const itemsArr = items.map(([desc, qty, price]) => ({ desc, qty, price }));
    const total = Math.round(itemsArr.reduce((s, i) => s + i.qty * i.price, 0) * 1.14 * 100) / 100;
    await put(ctx, 'invoices', { number: `INV-${String(1000 + n++)}`, customer_id: c[ci], date: day(d), due: day(d + 30), status, tax_rate: 14, items: itemsArr, paid: full ? total : paid });
  }
  const E: [number, string, string, number, number][] = [
    [-90, 'Zamalek Offices', 'rent', 15000, 0], [-60, 'Zamalek Offices', 'rent', 15000, 0], [-30, 'Zamalek Offices', 'rent', 15000, 0],
    [-85, 'Office Mart', 'supplies', 2400, 14], [-40, 'Office Mart', 'supplies', 1800, 14], [-70, 'Cairo Electric', 'utilities', 900, 14],
    [-25, 'Cairo Electric', 'utilities', 1100, 14], [-55, 'Fast Cab', 'transport', 650, 0], [-15, 'Social Ads Co', 'marketing', 4000, 14],
    [-5, 'Payroll run', 'salaries', 38000, 0], [-35, 'Payroll run', 'salaries', 38000, 0],
  ];
  for (const [d, vendor, category, net, tax_rate] of E) await put(ctx, 'expenses', { date: day(d), vendor, category, net, tax_rate, note: '' });
}
