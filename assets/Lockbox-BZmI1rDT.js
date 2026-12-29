var e=`/** @jsxImportSource @solidjs/web */
import { Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { createTieForm, injectForm, focusReceipt, restartForm } from '@tiekit/form-solid';
import { tie, LockboxForm } from './Lockbox/registry';
import styles from './Lockbox.css?inline';

const banks = [
  { value: 'A', label: 'Harbour' },
  { value: 'B', label: 'Central' },
];

function doors(bank: string) {
  return Array.from({ length: 8 }, (_, i) => ({
    value: bank + (i + 1),
    label: bank + (i + 1),
    disabled: i === 4,
    data: { hours: i < 4 ? 4 : 8 },
  }));
}

const rental = tie
  .fields([
    {
      key: 'bank',
      type: 'radio',
      schema: z.enum(['A', 'B']),
      props: { label: 'Station', options: banks },
    },
    {
      key: 'door',
      type: 'radio',
      schema: z.string('Choose a locker.'),
      props: { label: 'Locker' },
    },
    {
      key: 'name',
      type: 'text',
      schema: z
        .string()
        .trim()
        .min(1, 'Add a name for the claim ticket.')
        .max(24, 'Use up to 24 characters.'),
      props: { label: 'Ticket name' },
    },
  ])
  .defaults({ bank: 'A' })
  .states(({ value, computed }) => ({
    bank: { resets: [value.door] },
    door: { props: { options: computed(() => doors(value.bank())) } },
  }))
  .actions({
    rent: ({ bank, door, name }) => {
      if (door === 'A2')
        return { issues: [{ path: 'door', message: 'A2 was just taken. Choose another locker.' }] };
      const slot = doors(bank).find((d) => d.value === door && !d.disabled);
      if (!slot)
        return {
          issues: [{ path: 'door', message: 'Choose an available locker at this station.' }],
        };
      return { name, door, hours: slot.data.hours };
    },
  })
  .build();

export default function Lockbox(): JSX.Element {
  const form = createTieForm(rental);
  const live = injectForm(form);
  const hours = () => live.option('door')?.data?.hours;
  return (
    <section class="lb-hall" aria-label="Station luggage lockers">
      <style>{styles}</style>
      <div class="lb-sign">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <rect width="100" height="100" rx="12" fill="#23261e" />
          <path d="M40 36V24H60V36M20 77H80" fill="none" stroke="#ffcc44" stroke-width="5" />
          <rect x="18" y="34" width="64" height="36" rx="6" fill="#ffcc44" />
          <path d="M32 34V70M68 34V70" stroke="#23261e" stroke-width="5" />
        </svg>
        <h2>Left luggage</h2>
        <p>Try A2 for a booking conflict. Changing stations clears your locker choice.</p>
      </div>
      <Show
        when={live.actions.rent.result()}
        fallback={
          <LockboxForm
            form={form}
            idPrefix="lockbox"
            action="rent"
            layoutStyle="none"
            class="lb-panel"
          >
            <p role="status">
              {hours()
                ? \`\${live.option('bank')?.label} · \${live.value.door()} · \${hours()} hours\`
                : 'Select a door to see the time limit.'}
            </p>
            <button type="submit" disabled={live.actions.rent.pending}>
              Reserve locker
            </button>
          </LockboxForm>
        }
      >
        {(ticket) => (
          <div
            class="lb-ticket"
            role="group"
            aria-labelledby="lb-ticket-label"
            ref={focusReceipt(form)}
          >
            <div id="lb-ticket-label">
              <small>CLAIM TICKET / {live.option('bank')?.label}</small>
              <strong>{ticket().door}</strong>
            </div>
            <p>
              {ticket().name} has this locker for {ticket().hours} hours.
            </p>
            <button type="button" onClick={() => restartForm(form)}>
              Release locker
            </button>
          </div>
        )}
      </Show>
    </section>
  );
}
`;export{e as default};