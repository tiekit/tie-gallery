var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type TieGroupExtras,
  type TieListExtras,
} from '@tiekit/form-solid';
import { defineField, type FieldOf, type WrapOf } from '@tiekit/form-solid/define-field';
import { choice, text, type ChoiceOption } from '@tiekit/form/primitives';
import { Portrait } from './art';
import { MAX_NOTES, type Guest, type Note } from './data';
import { nextGuest } from './logic';

type Named = { readonly label?: string };
type Picks = Named & { readonly options?: readonly ChoiceOption<string>[] };

export const Frame = defineField((f: WrapOf<object>) => (
  <FieldWrapper class="rs-field" data-field={f.field.path.split('.').at(-1)}>
    <FieldLabel class="rs-label" />
    <FieldControl />
    <FieldError class="rs-error" />
  </FieldWrapper>
));

export const Row = defineField((f: FieldOf<object> & TieGroupExtras) => <>{f.children}</>, {
  wrap: 'none',
});

export const GuestName = defineField(
  (f: FieldOf<string, Named & { readonly cleared?: boolean }>) => {
    const api = createPrimitive(text, f);
    return (
      <>
        <input {...api.inputProps()} autocomplete="off" spellcheck={false} />
        <span class="rs-alibi" data-cleared={f.props.cleared ? '' : undefined}>
          {f.props.cleared ? 'Alibi holds' : 'No alibi'}
        </span>
      </>
    );
  },
);

export const Select = defineField((f: FieldOf<string, Picks>) => {
  const api = createPrimitive(choice, f);
  return (
    <select {...api.selectProps()}>
      <Show when={!f.value && !api.options().some((option) => option.value === '')}>
        <option {...api.placeholderProps()}>Choose</option>
      </Show>
      <For each={api.options()} keyed={false}>
        {(option) => <option {...api.optionProps(option().value)}>{option().label}</option>}
      </For>
    </select>
  );
});

export const Accuse = defineField((f: FieldOf<string, Picks>) => {
  const api = createPrimitive(choice, f);
  return (
    <div {...api.listProps()} class="rs-lineup">
      <For each={api.options()} keyed={false}>
        {(option) => (
          <label>
            <input {...api.radioProps(option().value)} />
            <Portrait id={String(option().value)} />
            <span>{option().label}</span>
          </label>
        )}
      </For>
    </div>
  );
});

export const Guests = defineField(
  (f: FieldOf<readonly Guest[]> & TieListExtras<Guest>) => (
    <section class="rs-guests" aria-label="Guests">
      <For each={f.items}>
        {(item) => {
          const guest = () => f.value?.[item.index];
          return (
            <div class="rs-guest" data-pin={\`guest:\${guest()?.id}\`}>
              <Portrait id={guest()?.id ?? ''} />
              {item.node}
              <button
                type="button"
                class="rs-remove"
                aria-label={\`Remove \${guest()?.name}\`}
                disabled={f.items.length <= 2}
                onClick={() => f.remove(item.index)}
              >
                ×
              </button>
            </div>
          );
        }}
      </For>
      <Show when={nextGuest(f.value ?? [])}>
        {(guest) => (
          <button type="button" class="rs-add" onClick={() => f.append(guest())}>
            Add {guest().name}
          </button>
        )}
      </Show>
    </section>
  ),
  { wrap: 'none' },
);

export const Statements = defineField(
  (f: FieldOf<readonly Note[], { readonly next?: Note }> & TieListExtras<Note>) => (
    <section class="rs-notes" aria-label="Statements">
      <For each={f.items}>
        {(item) => (
          <div
            class="rs-note"
            role="group"
            aria-label={\`Statement \${item.index + 1}\`}
            data-note={item.index}
          >
            <i class="rs-pin" data-pin={\`who:\${item.index}\`} />
            <i class="rs-pin rs-pin-vouch" data-pin={\`vouch:\${item.index}\`} />
            <i class="rs-pin rs-pin-out" data-pin={\`out:\${item.index}\`} />
            {item.node}
            <button
              type="button"
              class="rs-remove"
              aria-label={\`Remove statement \${item.index + 1}\`}
              onClick={() => f.remove(item.index)}
            >
              ×
            </button>
          </div>
        )}
      </For>
      <Show
        when={f.props.next}
        fallback={
          <p class="rs-full">
            {f.items.length >= MAX_NOTES ? 'The board is full.' : 'Every guest has spoken.'}
          </p>
        }
      >
        {(next) => (
          <button type="button" class="rs-add" onClick={() => f.append(next())}>
            Add a statement
          </button>
        )}
      </Show>
    </section>
  ),
  { wrap: 'none' },
);
`;export{e as default};