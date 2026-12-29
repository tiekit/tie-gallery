var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { tie, OverprintForm } from './Overprint/registry';
import styles from './Overprint.css?inline';

const stock = { act: 'Echo Park', venue: 'The Foundry', ink: 'Blue' as const };
const inks = { Blue: '#2336ad', Wine: '#9e1445', Pine: '#006653' };
const poster = tie
  .fields([
    {
      key: 'act',
      type: 'text',
      schema: z
        .string()
        .trim()
        .min(1, 'Name the act.')
        .max(18, 'Keep the act under 19 characters.'),
      props: { label: 'Headliner' },
    },
    {
      key: 'venue',
      type: 'text',
      schema: z.string().trim().min(1, 'Name the venue.').max(28, 'Use up to 28 characters.'),
      props: { label: 'Venue' },
    },
    {
      key: 'ink',
      type: 'radio',
      schema: z.enum(['Blue', 'Wine', 'Pine']),
      props: {
        label: 'Second ink',
        options: Object.keys(inks).map((value) => ({ value, label: value })),
      },
    },
  ])
  .defaults(stock)
  .actions({ save: (value) => value })
  .build();

export default function Overprint(): JSX.Element {
  const form = createTieForm(poster);
  const live = injectForm(form);
  return (
    <section class="op-studio" aria-label="Concert poster studio">
      <style>{styles}</style>
      <div class="op-print" style={{ color: inks[live.value.ink()] }}>
        <strong>{live.value.act() || '…'}</strong>
        <svg viewBox="0 0 300 250" aria-hidden="true">
          <circle cx="174" cy="108" r="106" fill="#ff663d" />
          <g fill="none" stroke="currentColor" stroke-width="8">
            <For each={Array.from({ length: 14 }, (_, i) => 14 + i * 13)}>
              {(r) => <circle cx="110" cy="192" r={r} />}
            </For>
          </g>
        </svg>
        <b>{live.value.venue() || '…'}</b>
        <span>FRI 18 SEP　 /　 DOORS 20.00</span>
      </div>
      <div class="op-desk">
        <small>02 / SCREEN PRINT</small>
        <h2>Gig poster</h2>
        <OverprintForm
          form={form}
          idPrefix="overprint"
          action="save"
          layoutStyle="none"
          onSubmitted={(outcome) => {
            if (outcome.ok) form.rebaseline(outcome.result);
          }}
        >
          <button type="submit" disabled={!live.state.dirty() || live.actions.save.pending}>
            Save proof
          </button>
          <p role="status">
            {live.state.dirty()
              ? 'Unsaved edits'
              : live.actions.save.result() !== undefined
                ? 'Proof saved for this session'
                : 'Original proof'}
          </p>
          <div class="op-proof">
            <For each={['act', 'venue', 'ink'] as const}>
              {(key) => (
                <button
                  type="button"
                  disabled={!live.fieldState(key).dirty}
                  onClick={() => form.resetField(key)}
                >
                  <span>Restore {key}</span>
                  <b>{live.fieldState(key).baseline}</b>
                </button>
              )}
            </For>
          </div>
        </OverprintForm>
      </div>
    </section>
  );
}
`;export{e as default};