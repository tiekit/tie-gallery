var e=`import * as z from 'zod';
import { FLOORS, HOURS, ROOMS } from './data';
import {
  guestOptions,
  nameOf,
  nextNote,
  roomIssue,
  suspectsIn,
  vouchIssue,
  whoIssue,
  witnessOptions,
} from './logic';
import { tie } from './registry';

export const redString = tie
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
      rest: false,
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
`;export{e as default};