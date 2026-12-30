var e=`/** @jsxImportSource @solidjs/web */
import { Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, focusReceipt, injectForm, restartForm } from '@tiekit/form-solid';
import { Portrait } from './RedString/art';
import { Board } from './RedString/board';
import { START } from './RedString/data';
import { redString } from './RedString/red-string.form';
import { config } from './RedString/registry';
import styles from './RedString.css?inline';

await config.preload(redString);

export default function RedString(): JSX.Element {
  const form = createTieForm(redString, { initial: START });
  const live = injectForm(form);
  return (
    <section class="rs-board" data-showcase="red-string" aria-label="Hotel Alba case board">
      <style>{styles}</style>
      <header class="rs-head">
        <h2>Who took the golden pear?</h2>
        <p>
          It left the library at 9 pm. Move Bruno out of the kitchen and Ada’s alibi goes with him.
        </p>
      </header>
      <Show when={live.actions.close.result()} fallback={<Board form={form} />}>
        {(verdict) => (
          <div
            class="rs-verdict"
            role="group"
            aria-labelledby="rs-verdict-title"
            ref={focusReceipt(form)}
          >
            <Portrait id={verdict().culprit} />
            <div>
              <h3 id="rs-verdict-title">Case closed</h3>
              <p>
                {verdict().name} took the golden pear. {verdict().statements} statements agree.
              </p>
              <button
                type="button"
                onClick={() => restartForm(form, { reset: () => form.load(START) })}
              >
                Reopen the case
              </button>
            </div>
          </div>
        )}
      </Show>
    </section>
  );
}
`;export{e as default};