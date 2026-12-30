var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { createTieForm, focusReceipt, injectForm, restartForm } from '@tiekit/form-solid';
import {
  ACCOUNTS,
  APPROVERS,
  CHARGES,
  COUNTRIES,
  CURRENCIES,
  PURPOSES,
  SPEEDS,
} from './WireTransfer/data';
import {
  accountOf,
  arrivalOf,
  countryOf,
  ibanIssue,
  money,
  needsApproval,
  quoteOf,
  routingIssue,
} from './WireTransfer/logic';
import { config, tie, WireTransferForm } from './WireTransfer/registry';
import styles from './WireTransfer.css?inline';

const START = {
  from: 'operating',
  payee: '',
  country: 'DE',
  iban: '',
  routing: '',
  sortCode: '',
  number: '',
  currency: 'EUR',
  speed: 'standard',
  charges: 'shared',
  reference: '',
};

const definition = tie
  .schema(
    z.object({
      from: z.string(),
      payee: z.string().trim().min(2, 'Enter the name on the recipient’s account.'),
      country: z.string(),
      iban: z.string(),
      routing: z.string(),
      sortCode: z.string().regex(/^\\d{2}-?\\d{2}-?\\d{2}$/, 'A sort code has 6 digits.'),
      number: z.string().regex(/^\\d{6,17}$/, 'Enter the account number, digits only.'),
      amount: z.number('Enter an amount.').min(1, 'Send at least 1.00.'),
      currency: z.string(),
      speed: z.string('Choose a speed.'),
      charges: z.string(),
      purpose: z.string('Choose a purpose.'),
      reference: z
        .string()
        .min(1, 'Add a reference, such as an invoice number.')
        .max(35, 'Use 35 characters or fewer.'),
      approver: z.string('Choose who approves this payment.'),
    }),
  )
  .fields([
    {
      type: 'section',
      props: { title: 'Recipient' },
      fields: [
        {
          type: 'grid',
          props: { columns: { base: 1, sm: 2 } },
          fields: [
            { key: 'payee', type: 'text', props: { label: 'Account holder', autocomplete: 'off' } },
            {
              key: 'country',
              type: 'select',
              props: { label: 'Bank country', options: COUNTRIES },
            },
            {
              key: 'iban',
              type: 'text',
              span: { base: 1, sm: 2 },
              props: { label: 'IBAN', autocomplete: 'off' },
            },
            {
              key: 'routing',
              type: 'text',
              props: { label: 'Routing number', inputMode: 'numeric', autocomplete: 'off' },
            },
            {
              key: 'sortCode',
              type: 'text',
              props: { label: 'Sort code', placeholder: '00-00-00', autocomplete: 'off' },
            },
            {
              key: 'number',
              type: 'text',
              props: { label: 'Account number', inputMode: 'numeric', autocomplete: 'off' },
            },
          ],
        },
      ],
    },
    {
      type: 'section',
      props: { title: 'Payment' },
      fields: [
        {
          type: 'grid',
          props: { columns: { base: 1, sm: 2 } },
          fields: [
            {
              key: 'from',
              type: 'select',
              span: { base: 1, sm: 2 },
              props: {
                label: 'Pay from',
                options: ACCOUNTS.map(({ id, name, tail, currency, balance }) => ({
                  value: id,
                  label: \`\${name} ••\${tail}, \${money(balance, currency)}\`,
                })),
              },
            },
            {
              key: 'amount',
              type: 'money',
              props: { label: 'Recipient gets', currencyFrom: 'currency', placeholder: '0.00' },
            },
            { key: 'currency', type: 'select', props: { label: 'Currency', options: CURRENCIES } },
            { key: 'purpose', type: 'select', props: { label: 'Purpose', options: PURPOSES } },
            {
              key: 'reference',
              type: 'text',
              props: { label: 'Reference', placeholder: 'INV-2048', autocomplete: 'off' },
            },
          ],
        },
      ],
    },
    {
      type: 'section',
      props: { title: 'Delivery' },
      fields: [
        {
          type: 'grid',
          props: { columns: { base: 1, sm: 2 } },
          fields: [
            { key: 'speed', type: 'toggleGroup', props: { label: 'Speed', options: SPEEDS } },
            { key: 'charges', type: 'radio', props: { label: 'Bank fees', options: CHARGES } },
            {
              key: 'approver',
              type: 'select',
              span: { base: 1, sm: 2 },
              props: {
                label: 'Second approver',
                description: 'Payments worth $10,000 or more need a second approval.',
                options: APPROVERS,
              },
            },
          ],
        },
      ],
    },
  ])
  .states(({ value, computed }) => {
    const other = (scheme: string) => computed(() => countryOf(value.country())?.scheme !== scheme);
    return {
      iban: {
        inactive: other('iban'),
        props: {
          placeholder: value.country.pick(
            { DE: 'DE89 3704 0044 0532 0130 00', FR: 'FR14 2004 1010 0505 0001 3M02 606' },
            '',
          ),
        },
        check: (iban) => ibanIssue(iban, value.country()),
      },
      routing: { inactive: other('routing'), check: (routing) => routingIssue(routing) },
      sortCode: { inactive: other('sort') },
      number: { inactive: value.country.oneOf(['DE', 'FR']) },
      amount: {
        check: (amount) => {
          const quote = quoteOf({
            from: value.from(),
            amount,
            currency: value.currency(),
            speed: value.speed(),
            charges: value.charges(),
          });
          return quote.left < 0
            ? \`\${quote.account?.name ?? 'This account'} is \${money(-quote.left, quote.home)} short, with fees.\`
            : undefined;
        },
      },
      approver: {
        inactive: computed(() => !needsApproval(value.amount(), value.currency())),
      },
    };
  })
  .onEdit('country', (edit, { set, reset }) => {
    reset(['iban', 'routing', 'sortCode', 'number']);
    const country = countryOf(edit.to);
    if (country) set('currency', country.currency);
  })
  .actions({
    send: (payment) => ({
      payee: payment.payee,
      sent: money(payment.amount, payment.currency),
      arrival: arrivalOf(payment.speed),
      approver: APPROVERS.find(({ value }) => value === payment.approver)?.label.split(',')[0],
      from: accountOf(payment.from)?.name,
      reference: payment.reference,
    }),
  })
  .build();

await config.preload(definition);

export default function WireTransfer(): JSX.Element {
  const form = createTieForm(definition, { initial: START });
  const live = injectForm(form);
  const quote = createMemo(() =>
    quoteOf({
      from: live.value.from(),
      amount: live.value.amount(),
      currency: live.value.currency(),
      speed: live.value.speed(),
      charges: live.value.charges(),
    }),
  );
  const currency = () => live.value.currency() ?? 'EUR';
  const approval = () => needsApproval(live.value.amount(), currency());
  return (
    <section class="wt" data-showcase="wire-transfer" aria-label="Northgate business banking">
      <style>{styles}</style>
      <header class="wt-bar">
        <strong>Northgate</strong>
        <span>Halden Studio Ltd.</span>
      </header>
      <Show
        when={live.actions.send.result()}
        fallback={
          <div class="wt-body">
            <div class="wt-main">
              <h2>New international payment</h2>
              <WireTransferForm form={form} idPrefix="wire" action="send" class="wt-form">
                <button type="submit" class="wt-submit" disabled={live.actions.send.pending}>
                  {approval() ? 'Send for approval' : 'Send payment'}
                </button>
              </WireTransferForm>
            </div>
            <aside class="wt-summary" aria-label="Payment summary">
              <p class="wt-total">
                <span>Total debit</span>
                <strong>{money(quote().total, quote().home)}</strong>
              </p>
              <dl>
                <div>
                  <dt>Recipient gets</dt>
                  <dd>{money(live.value.amount() ?? 0, currency())}</dd>
                </div>
                <Show when={currency() !== quote().home}>
                  <div>
                    <dt>Sample rate</dt>
                    <dd>
                      1 {currency()} = {quote().rate.toFixed(4)} {quote().home}
                    </dd>
                  </div>
                </Show>
                <div>
                  <dt>Our fee</dt>
                  <dd>{money(quote().fee, quote().home)}</dd>
                </div>
                <div>
                  <dt>Arrives by</dt>
                  <dd>{arrivalOf(live.value.speed())}</dd>
                </div>
                <div data-short={quote().left < 0 ? '' : undefined}>
                  <dt>{quote().account?.name} balance after</dt>
                  <dd>{money(quote().left, quote().home)}</dd>
                </div>
              </dl>
              <svg class="wt-route" viewBox="0 0 280 96" aria-hidden="true">
                <path d="M34 48H246" />
                <Show when={approval()}>
                  <circle cx="87" cy="48" r="6" />
                </Show>
                <circle cx="34" cy="48" r="14" />
                <circle cx="140" cy="48" r="6" />
                <circle cx="246" cy="48" r="14" />
                <text x="34" y="86">
                  You
                </text>
                <Show when={approval()}>
                  <text x="87" y="28">
                    Approval
                  </text>
                </Show>
                <text x="140" y="86">
                  Northgate
                </text>
                <text x="246" y="86">
                  {countryOf(live.value.country())?.value}
                </text>
              </svg>
            </aside>
          </div>
        }
      >
        {(receipt) => (
          <div
            class="wt-receipt"
            role="group"
            aria-labelledby="wt-receipt-title"
            ref={focusReceipt(form)}
          >
            <h2 id="wt-receipt-title">
              {receipt().approver ? 'Waiting for approval' : 'Payment sent'}
            </h2>
            <p>
              {receipt().approver
                ? \`\${receipt().approver} needs to approve \${receipt().sent} to \${receipt().payee}.\`
                : \`\${receipt().sent} is on its way to \${receipt().payee}.\`}
            </p>
            <dl>
              <div>
                <dt>From</dt>
                <dd>{receipt().from}</dd>
              </div>
              <div>
                <dt>Reference</dt>
                <dd>{receipt().reference}</dd>
              </div>
              <div>
                <dt>Arrives by</dt>
                <dd>{receipt().arrival}</dd>
              </div>
            </dl>
            <button
              type="button"
              class="wt-submit"
              onClick={() => restartForm(form, { reset: () => form.load(START) })}
            >
              Make another payment
            </button>
          </div>
        )}
      </Show>
    </section>
  );
}
`;export{e as default};