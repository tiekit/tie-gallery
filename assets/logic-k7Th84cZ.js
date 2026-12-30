var e=`import { ACCOUNTS, APPROVAL_LIMIT, COUNTRIES, RATES } from './data';

export const accountOf = (id: string | undefined) => ACCOUNTS.find((account) => account.id === id);
export const countryOf = (id: string | undefined) =>
  COUNTRIES.find((country) => country.value === id);

export const money = (amount: number, currency: string): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);

const cents = (amount: number): number => Math.round(amount * 100) / 100;

export interface QuoteInput {
  readonly from?: string | undefined;
  readonly amount?: number | undefined;
  readonly currency?: string | undefined;
  readonly speed?: string | undefined;
  readonly charges?: string | undefined;
}

export const quoteOf = ({ from, amount = 0, currency = 'USD', speed, charges }: QuoteInput) => {
  const account = accountOf(from);
  const home = account?.currency ?? 'USD';
  const rate = (RATES[currency] ?? 1) / (RATES[home] ?? 1);
  const fee = (speed === 'priority' ? 35 : 12) + (charges === 'sender' ? 18 : 0);
  const debit = cents(amount * rate);
  const total = debit === 0 ? 0 : cents(debit + fee);
  return { account, home, rate, fee, debit, total, left: cents((account?.balance ?? 0) - total) };
};

export const needsApproval = (amount: number | undefined, currency: string | undefined): boolean =>
  (amount ?? 0) * (RATES[currency ?? 'USD'] ?? 1) >= APPROVAL_LIMIT;

const IBAN_LENGTH: Readonly<Record<string, number>> = { DE: 22, FR: 27 };

export const ibanIssue = (value: string, country: string | undefined): string | undefined => {
  const iban = value.replace(/\\s/g, '').toUpperCase();
  const place = countryOf(country);
  if (place === undefined) return undefined;
  if (iban === '') return 'Enter the IBAN.';
  if (!iban.startsWith(place.value))
    return \`An IBAN for \${place.label} starts with \${place.value}.\`;
  const length = IBAN_LENGTH[place.value];
  if (iban.length !== length || !/^[A-Z0-9]+$/.test(iban))
    return \`An IBAN for \${place.label} has \${length} letters and digits.\`;
  const digits = (iban.slice(4) + iban.slice(0, 4)).replace(/[A-Z]/g, (letter) =>
    String(letter.charCodeAt(0) - 55),
  );
  let rest = 0;
  for (const digit of digits) rest = (rest * 10 + Number(digit)) % 97;
  return rest === 1 ? undefined : 'This IBAN has a typo. Check it against the invoice.';
};

export const routingIssue = (value: string): string | undefined => {
  if (!/^\\d{9}$/.test(value)) return 'A routing number has 9 digits.';
  const sum = [...value].reduce((all, digit, at) => all + Number(digit) * [3, 7, 1][at % 3]!, 0);
  return sum % 10 === 0 ? undefined : 'This routing number has a typo.';
};

const DAY = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

export const arrivalOf = (speed: string | undefined, today = new Date()): string => {
  const date = new Date(today);
  let days = speed === 'priority' ? 1 : 3;
  while (days > 0) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() % 6 !== 0) days -= 1;
  }
  return DAY.format(date);
};
`;export{e as default};