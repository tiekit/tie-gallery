var e=`export const lots = [
  {
    id: 'ET',
    name: 'Yirgacheffe',
    origin: 'Ethiopia',
    color: '#df582b',
    price: 1850,
    target: 24,
    stock: 6,
  },
  {
    id: 'CO',
    name: 'Huila',
    origin: 'Colombia',
    color: '#37655b',
    price: 1600,
    target: 20,
    stock: 22,
  },
  {
    id: 'GT',
    name: 'Antigua',
    origin: 'Guatemala',
    color: '#d29b2f',
    price: 1725,
    target: 16,
    stock: 10,
  },
  { id: 'KE', name: 'Nyeri', origin: 'Kenya', color: '#803f55', price: 2100, target: 12, stock: 2 },
  {
    id: 'BR',
    name: 'Cerrado',
    origin: 'Brazil',
    color: '#5477a0',
    price: 1450,
    target: 20,
    stock: 20,
  },
];

export type Lot = (typeof lots)[number];
export type Line = { readonly stock?: number; readonly order?: number };

export const money = (cents: number) => '$' + (cents / 100).toFixed(2);
export const count = (value: number | undefined) =>
  value !== undefined && Number.isInteger(value) && value >= 0 && value <= 99 ? value : 0;

export function totals(lines: readonly Line[]) {
  let bags = 0;
  let cost = 0;
  let short = 0;
  lots.forEach((lot, index) => {
    const line = lines[index];
    const order = count(line?.order);
    bags += order;
    cost += order * lot.price;
    if (count(line?.stock) + order < lot.target) short++;
  });
  return { bags, cost, short };
}
`;export{e as default};