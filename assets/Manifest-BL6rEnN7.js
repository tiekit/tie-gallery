var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { createTieForm, focusReceipt, injectForm } from '@tiekit/form-solid';
import { lots, count, money, totals } from './Manifest/lots';
import { tie, ManifestForm, config } from './Manifest/registry';
import styles from './Manifest.css?inline';

const quantity = z
  .number('Enter a count.')
  .int('Whole bags only.')
  .min(0, 'Use 0–99.')
  .max(99, 'Use 0–99.');
const definition = tie
  .fields([
    {
      key: 'lots',
      type: 'list',
      props: { items: lots, itemKey: 'id', itemText: 'name' },
      fields: [
        { key: 'id', type: 'text', hidden: true, schema: z.string() },
        { key: 'stock', type: 'count', props: { label: 'stock' }, schema: quantity },
        { key: 'order', type: 'count', props: { label: 'order' }, schema: quantity },
      ],
    },
  ])
  .actions({ save: (value) => value })
  .build();

await config.preload(definition);

export default function Manifest(): JSX.Element {
  const initial = { lots: lots.map(({ id, stock }) => ({ id, stock, order: 0 })) };
  const form = createTieForm(definition, { initial });
  const live = injectForm(form);
  const lines = () => live.value.lots() ?? [];
  const summary = createMemo(() => totals(lines()));
  const fill = () => {
    lines().forEach((line, index) => {
      const needed = lots[index]!.target - count(line.stock);
      if (needed > count(line.order)) form.set(\`lots.\${index}.order\`, needed);
    });
  };

  return (
    <section class="mf-stage" aria-label="Manifest coffee inventory">
      <style>{styles}</style>
      <div class="mf-paper">
        <header class="mf-title">
          <div>
            <div class="mf-wordmark">
              <svg viewBox="0 0 36 22" aria-hidden="true">
                <circle cx="21" cy="9" r="8" fill="#dd5c2c" />
                <path
                  d="M0 19 12 4l9 11 5-6 10 10z"
                  fill="currentColor"
                  stroke="#fffaf0"
                  stroke-width="1.3"
                />
                <path d="M3 21h31" stroke="currentColor" stroke-width="2" />
              </svg>
              Summit Coffee Co.
            </div>
            <h2>Stock order</h2>
          </div>
          <div class="mf-stamp">
            <span>Warehouse 02</span>
            <i aria-hidden="true"></i>
            <span>1 kg bags</span>
          </div>
        </header>
        <Show
          when={live.actions.save.result()}
          fallback={
            <>
              <div class="mf-tools">
                <p role="status">
                  {summary().short === 0
                    ? 'All targets covered'
                    : \`\${summary().short} lot\${summary().short === 1 ? '' : 's'} below target\`}
                </p>
                <button type="button" class="mf-reset" onClick={() => form.load(initial)}>
                  Reset
                </button>
                <button
                  class="mf-fill"
                  type="button"
                  disabled={summary().short === 0}
                  onClick={fill}
                >
                  <svg aria-hidden="true" viewBox="0 0 20 20">
                    <path d="M3 4h9M3 10h6M3 16h4M14 8v9M10 12.5h8" />
                  </svg>
                  Fill shortages
                </button>
              </div>
              <ManifestForm
                form={form}
                idPrefix="manifest"
                class="mf-form"
                layoutStyle="none"
                action="save"
              >
                <footer class="mf-total">
                  <div aria-live="polite">
                    <span>
                      {summary().bags} {summary().bags === 1 ? 'bag' : 'bags'} · {summary().bags} kg
                    </span>
                    <strong>{money(summary().cost)}</strong>
                  </div>
                  <button
                    type="submit"
                    disabled={summary().bags === 0 || live.actions.save.pending}
                  >
                    Save order <span aria-hidden="true">→</span>
                  </button>
                </footer>
              </ManifestForm>
            </>
          }
        >
          {(order) => (
            <div class="mf-saved" ref={focusReceipt(form)}>
              <h3>Order saved</h3>
              <p>Saved for this session. No order was sent.</p>
              <For each={order().lots}>
                {(line, i) => (
                  <Show when={line.order > 0}>
                    <div class="mf-summary">
                      <span>{lots[i()]!.name}</span>
                      <span>
                        {line.order} × {money(lots[i()]!.price)}
                      </span>
                      <strong>{money(line.order * lots[i()]!.price)}</strong>
                    </div>
                  </Show>
                )}
              </For>
              <footer class="mf-total">
                <div>
                  <span>
                    {summary().bags} {summary().bags === 1 ? 'bag' : 'bags'} · {summary().bags} kg
                  </span>
                  <strong>{money(summary().cost)}</strong>
                </div>
                <button type="button" onClick={() => form.load(order())}>
                  Edit order
                </button>
              </footer>
            </div>
          )}
        </Show>
      </div>
    </section>
  );
}
`;export{e as default};