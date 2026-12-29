var e=`/** @jsxImportSource @solidjs/web */
import { Show } from 'solid-js';
import { defineField, type FieldOf, type TieGroupExtras } from '@tiekit/form-solid';

export const Receiver = defineField(
  (f: FieldOf<object> & TieGroupExtras) => (
    <div class="rx-group">
      <Show when={f.load}>
        <div role="status">
          <Show when={f.load?.state === 'loading'}>Receiving sky map…</Show>
          <Show when={f.load?.state === 'failed'}>
            <p>Signal lost. Reconnect to try again.</p>
            <button type="button" onClick={() => f.load?.retry()}>
              Reconnect
            </button>
          </Show>
          <Show when={f.load?.state === 'loaded'}>Sky map online</Show>
        </div>
      </Show>
      {f.children}
    </div>
  ),
  { wrap: 'none' },
);
`;export{e as default};