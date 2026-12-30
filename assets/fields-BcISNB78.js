var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { TieGroupExtras, TieListExtras } from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { Variable } from './data';
import { parseEnv } from './logic';

export const Row = defineField(
  (f: FieldOf<object> & TieGroupExtras) => <div class="dp-row">{f.children}</div>,
  { wrap: 'none' },
);

export const Variables = defineField(
  (f: FieldOf<readonly Variable[]> & TieListExtras<Variable>) => {
    const paste = (event: ClipboardEvent): void => {
      const rows = parseEnv(event.clipboardData?.getData('text') ?? '');
      if (rows.length === 0) return;
      event.preventDefault();
      const kept = (f.value ?? []).filter((row) => row.name !== '' || row.value !== '');
      f.setValue([...kept, ...rows]);
    };
    return (
      <div class="dp-vars" role="group" aria-label="Environment variables" onPaste={paste}>
        <p>Paste the contents of a .env file into any field to fill the list.</p>
        <For each={f.items}>
          {(item) => (
            <div class="dp-var" role="group" aria-label={\`Variable \${item.index + 1}\`}>
              {item.node}
              <button
                type="button"
                class="dp-remove"
                aria-label={\`Remove variable \${item.index + 1}\`}
                onClick={() => f.remove(item.index)}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m4 4 8 8M12 4l-8 8" />
                </svg>
              </button>
            </div>
          )}
        </For>
        <button
          type="button"
          class="dp-add"
          onClick={() => f.append({ name: '', value: '', scope: 'all' })}
        >
          Add variable
        </button>
      </div>
    );
  },
  { wrap: 'none' },
);
`;export{e as default};