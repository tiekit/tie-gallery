var e=`/** @jsxImportSource @solidjs/web */
import { createSignal } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Form } from '@tiekit/form';
import { injectForm } from '@tiekit/form-solid';
import { Hotel } from './art';
import type { redString } from './red-string.form';
import { RedStringForm } from './registry';
import { Strings } from './strings';

export type RedStringInstance = Form<typeof redString>;

export function Board(props: {
  readonly form: RedStringInstance;
  readonly drawn?: RedStringInstance;
  readonly children?: JSX.Element;
}): JSX.Element {
  const live = injectForm(props.form);
  const [active, setActive] = createSignal<number | undefined>(undefined);
  const follow = (event: Event): void => {
    const note = event.target instanceof Element ? event.target.closest('[data-note]') : null;
    setActive(note === null ? undefined : Number(note.getAttribute('data-note')));
  };
  return (
    <div
      class="rs-wall"
      onPointerOver={follow}
      onPointerLeave={() => setActive(undefined)}
      onFocusIn={follow}
    >
      <RedStringForm
        form={props.drawn ?? props.form}
        idPrefix="red-string"
        action="close"
        layoutStyle="none"
        class="rs-form"
      >
        <Hotel guests={live.value.guests()} notes={live.value.notes()} />
        <button type="submit" class="rs-close" disabled={live.actions.close.pending}>
          Close the case
        </button>
        {props.children}
      </RedStringForm>
      <Strings guests={live.value.guests()} notes={live.value.notes()} active={active()} />
    </div>
  );
}
`;export{e as default};