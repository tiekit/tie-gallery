var e=`export interface Account {
  readonly id: string;
  readonly name: string;
  readonly currency: string;
  readonly balance: number;
  readonly tail: string;
}

export const ACCOUNTS: readonly Account[] = [
  { id: 'operating', name: 'Operating', currency: 'USD', balance: 248_310.42, tail: '4471' },
  { id: 'payroll', name: 'Payroll', currency: 'USD', balance: 61_900, tail: '9026' },
  { id: 'europe', name: 'Europe', currency: 'EUR', balance: 87_450.15, tail: '1183' },
];

export const COUNTRIES = [
  { value: 'DE', label: 'Germany', currency: 'EUR', scheme: 'iban' },
  { value: 'FR', label: 'France', currency: 'EUR', scheme: 'iban' },
  { value: 'GB', label: 'United Kingdom', currency: 'GBP', scheme: 'sort' },
  { value: 'US', label: 'United States', currency: 'USD', scheme: 'routing' },
];

export const CURRENCIES = ['USD', 'EUR', 'GBP'].map((value) => ({ value, label: value }));

export const PURPOSES = [
  { value: 'goods', label: 'Goods' },
  { value: 'services', label: 'Services' },
  { value: 'payroll', label: 'Salaries' },
  { value: 'intercompany', label: 'Transfer to own company' },
];

export const SPEEDS = [
  { value: 'standard', label: 'Standard' },
  { value: 'priority', label: 'Priority' },
];

export const CHARGES = [
  { value: 'shared', label: 'Split fees with the recipient' },
  { value: 'sender', label: 'We pay all fees' },
];

export const APPROVERS = [
  { value: 'maren', label: 'Maren Holt, Finance director' },
  { value: 'idris', label: 'Idris Cole, Controller' },
];

export const RATES: Readonly<Record<string, number>> = { USD: 1, EUR: 1.09, GBP: 1.27 };

export const APPROVAL_LIMIT = 10_000;
`;export{e as default};