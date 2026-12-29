var e=`/** @jsxImportSource @solidjs/web */
import { For, Show, untrack } from 'solid-js';
import type { TieListExtras, TieGroupExtras } from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { lots, count, money, type Lot, type Line } from './lots';

export const LotCode = defineField((f: FieldOf<string>) => <input {...f.input()} type="hidden" />, {
  wrap: 'none',
});

function Bag(props: { lot: Lot }) {
  return (
    <svg class="mf-bag" aria-hidden="true" viewBox="0 0 44 55">
      <path fill="#1a352f" opacity=".12" d="M1 52 8 48h30l6 5-37 2z" />
      <path
        fill={props.lot.color}
        stroke="#23322a"
        stroke-width="1.3"
        stroke-linejoin="round"
        d="M7 2h30v7l4 39-5 4H7l-4-4L7 9Z"
      />
      <path fill="#171f1a" opacity=".22" d="m36 9 5 39-5 4-3-4zM7 52l3-4h23l3 4z" />
      <path d="M7 6h30M7 9h30M10 46h21M8 48h25" stroke="#142c23" stroke-opacity=".62" />
      <path fill="#fff6df" d="M10 15h22l1 26H9z" />
      <circle fill={props.lot.color} cx="22" cy="23" r="5" />
      <path d="m10 30 6-7 5 5 4-4 7 6Z" fill="#203e35" />
      <text
        x="21"
        y="38"
        text-anchor="middle"
        fill="#203e35"
        font-size="8"
        font-family="monospace"
        font-weight="bold"
      >
        {props.lot.id}
      </text>
    </svg>
  );
}

export const Ledger = defineField(
  (f: FieldOf<readonly Line[]> & TieListExtras) => (
    <div class="mf-table" role="table" aria-label="Coffee inventory">
      <div class="mf-row mf-columns" role="row">
        <For each={['Coffee lot', 'Per bag', 'Stock / target', 'Order bags', 'Amount']}>
          {(label) => <span role="columnheader">{label}</span>}
        </For>
      </div>
      <For each={f.items}>
        {(item) => {
          const lot = untrack(() => lots[item.index]!);
          const amount = () => count(f.value?.[item.index]?.order) * lot.price;
          return (
            <div class="mf-row" role="row">
              <div class="mf-lot" role="rowheader">
                <Bag lot={lot} />
                <div>
                  <strong>{lot.name}</strong>
                  <span>{lot.origin}</span>
                </div>
              </div>
              <span role="cell" class="mf-rate">
                {money(lot.price)}
                <small> / bag</small>
              </span>
              {item.node}
              <strong role="cell" class="mf-amount" data-empty={amount() === 0 ? '' : undefined}>
                {money(amount())}
              </strong>
            </div>
          );
        }}
      </For>
    </div>
  ),
  { wrap: 'none' },
);

type CountProps = { readonly label?: string };
export const Count = defineField<number, CountProps, Lot>(
  (f: FieldOf<number, CountProps, Lot>) => {
    const lot = () => f.row.data;
    const stock = () => f.props.label === 'stock';
    const value = () => count(f.value);
    const name = () => lot().name;
    return (
      <div class="mf-count" role="cell" data-kind={f.props.label}>
        <div class="mf-step">
          <Show when={!stock()}>
            <button
              type="button"
              aria-label={\`Remove one \${name()} bag\`}
              disabled={value() === 0}
              onClick={() => f.setValue(value() - 1)}
            >
              −
            </button>
          </Show>
          <input
            {...f.control}
            aria-label={\`\${name()} \${f.props.label}\`}
            type="number"
            inputmode="numeric"
            min="0"
            max="99"
            step="1"
            value={f.value ?? ''}
            onInput={(event) =>
              f.setValue(
                event.currentTarget.value === '' ? undefined : event.currentTarget.valueAsNumber,
              )
            }
            onBlur={() => f.markTouched()}
          />
          <Show when={!stock()} fallback={<span>/ {lot().target}</span>}>
            <button
              type="button"
              aria-label={\`Add one \${name()} bag\`}
              disabled={value() === 99}
              onClick={() => f.setValue(value() + 1)}
            >
              +
            </button>
          </Show>
        </div>
        <Show when={stock()}>
          <div
            class="mf-gauge"
            aria-hidden="true"
            data-low={value() < lot().target ? '' : undefined}
          >
            <div style={{ width: \`\${Math.min(100, (value() * 100) / lot().target)}%\` }} />
          </div>
        </Show>
        <Show when={f.messages[0]}>
          {(error) => (
            <span class="mf-error" id={f.ids.error} role="alert">
              {error()}
            </span>
          )}
        </Show>
      </div>
    );
  },
  { wrap: 'none', errorSink: 'self' },
);
export const Row = defineField((f: FieldOf<object> & TieGroupExtras) => <>{f.children}</>, {
  wrap: 'none',
});
`;export{e as default};