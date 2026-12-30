var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { createTieForm, focusReceipt, injectForm, restartForm } from '@tiekit/form-solid';
import { Hotel, Portrait } from './RedString/art';
import { FLOORS, GUESTS, HOURS, NOTES, ROOMS } from './RedString/data';
import {
  guestOptions,
  nameOf,
  nextNote,
  roomIssue,
  suspectsIn,
  vouchIssue,
  whoIssue,
  witnessOptions,
} from './RedString/logic';
import { config, RedStringForm, tie } from './RedString/registry';
import { Strings } from './RedString/strings';
import styles from './RedString.css?inline';

const START = { guests: [...GUESTS], notes: [...NOTES], culprit: 'dov' };

const definition = tie
  .schema(
    z.object({
      guests: z.array(z.object({ id: z.string(), name: z.string() })),
      notes: z.array(
        z.object({
          who: z.string(),
          floor: z.string(),
          room: z.string().default(''),
          hour: z.string(),
          vouch: z.string().default(''),
        }),
      ),
      suspects: z.array(z.string()),
      culprit: z.string(),
    }),
  )
  .fields([
    {
      key: 'guests',
      type: 'list',
      view: 'guests',
      rest: false,
      fields: [{ key: 'name', type: 'text', props: { label: 'Name' } }],
    },
    {
      key: 'notes',
      type: 'list',
      fields: [
        { key: 'who', type: 'select', props: { label: 'Guest' } },
        { key: 'hour', type: 'select', props: { label: 'Hour', options: HOURS } },
        { key: 'floor', type: 'select', props: { label: 'Floor', options: FLOORS } },
        { key: 'room', type: 'select', props: { label: 'Room' } },
        { key: 'vouch', type: 'select', props: { label: 'Who can confirm it?' } },
      ],
    },
    { key: 'suspects', hidden: true },
    { key: 'culprit', type: 'accuse', props: { label: 'Who took the pear?' } },
  ])
  .defaults({ guests: [], notes: [], culprit: '' })
  .states(({ value: { guests, notes, suspects }, computed }) => ({
    suspects: { value: computed(() => suspectsIn(guests(), notes())) },
    'guests[].name': {
      props: { cleared: computed(() => !(suspects() ?? []).includes(guests.row.id() ?? '')) },
      check: (name) => (name.trim() === '' ? 'Add a name.' : undefined),
    },
    notes: { props: { next: computed(() => nextNote(guests(), notes())) } },
    'notes[].who': {
      resets: [notes.row.vouch],
      props: { options: computed(() => guestOptions(guests(), notes.row.who() ?? '')) },
      check: (who) => whoIssue(guests(), who),
    },
    'notes[].hour': { resets: [notes.row.vouch] },
    'notes[].floor': { resets: [notes.row.room] },
    'notes[].room': {
      resets: [notes.row.vouch],
      props: {
        options: computed(() => ROOMS.filter((room) => room.floor === notes.row.floor())),
      },
      check: () => roomIssue(guests(), notes(), notes.row()),
    },
    'notes[].vouch': {
      props: { options: computed(() => witnessOptions(guests(), notes(), notes.row())) },
      check: () => vouchIssue(guests(), notes(), notes.row()),
    },
    culprit: {
      props: {
        options: computed(() =>
          guests().map(({ id }) => ({
            value: id,
            label: nameOf(guests(), id) ?? id,
            disabled: !(suspects() ?? []).includes(id),
          })),
        ),
      },
      check: (id) => {
        const name = nameOf(guests(), id);
        if (name === undefined) return 'Name a suspect.';
        return (suspects() ?? []).includes(id)
          ? undefined
          : \`\${name} has an alibi. Name someone else.\`;
      },
    },
  }))
  .actions({
    close: ({ guests, notes, culprit }) => ({
      culprit,
      name: nameOf(guests, culprit) ?? culprit,
      statements: notes.length,
    }),
  })
  .build();

await config.preload(definition);

export default function RedString(): JSX.Element {
  const form = createTieForm(definition, { initial: START });
  const live = injectForm(form);
  const [active, setActive] = createSignal<number | undefined>(undefined);
  const follow = (event: Event): void => {
    const note = event.target instanceof Element ? event.target.closest('[data-note]') : null;
    setActive(note === null ? undefined : Number(note.getAttribute('data-note')));
  };
  return (
    <section class="rs-board" data-showcase="red-string" aria-label="Hotel Alba case board">
      <style>{styles}</style>
      <header class="rs-head">
        <h2>Who took the golden pear?</h2>
        <p>
          It left the library at 9 pm. Move Bruno out of the kitchen and Ada’s alibi goes with him.
        </p>
      </header>
      <Show
        when={live.actions.close.result()}
        fallback={
          <div
            class="rs-wall"
            onPointerOver={follow}
            onPointerLeave={() => setActive(undefined)}
            onFocusIn={follow}
          >
            <RedStringForm
              form={form}
              idPrefix="red-string"
              action="close"
              layoutStyle="none"
              class="rs-form"
            >
              <Hotel guests={live.value.guests()} notes={live.value.notes()} />
              <button type="submit" class="rs-close" disabled={live.actions.close.pending}>
                Close the case
              </button>
            </RedStringForm>
            <Strings guests={live.value.guests()} notes={live.value.notes()} active={active()} />
          </div>
        }
      >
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