var e=`import {
  CAST,
  CRIME_HOUR,
  CRIME_ROOM,
  HOURS,
  MAX_NOTES,
  ROOMS,
  type Guest,
  type Note,
} from './data';

type Guests = readonly Guest[];
type Notes = readonly Note[];

export const nameOf = (guests: Guests, id: string | undefined): string | undefined => {
  const guest = guests.find((entry) => entry.id === id);
  return guest && (guest.name.trim() || 'Unnamed guest');
};

const roomOf = (id: string | undefined): string =>
  ROOMS.find((room) => room.value === id)?.label.toLowerCase() ?? 'room';

const hourOf = (id: string): string => HOURS.find((hour) => hour.value === id)?.label ?? id;

const placedAt = (
  notes: Notes,
  who: string | undefined,
  room: string | undefined,
  hour: string,
): boolean =>
  Boolean(room) &&
  notes.some((note) => note.who === who && note.room === room && note.hour === hour);

const vouched = (guests: Guests, notes: Notes, note: Note): boolean =>
  note.vouch !== note.who &&
  nameOf(guests, note.vouch) !== undefined &&
  placedAt(notes, note.vouch, note.room, note.hour);

export const suspectsIn = (guests: Guests, notes: Notes): string[] =>
  guests
    .filter(
      ({ id }) =>
        placedAt(notes, id, CRIME_ROOM, CRIME_HOUR) ||
        !notes.some(
          (note) => note.who === id && note.hour === CRIME_HOUR && vouched(guests, notes, note),
        ),
    )
    .map(({ id }) => id);

export const guestOptions = (guests: Guests, current: string) => [
  ...guests.map(({ id }) => ({ value: id, label: nameOf(guests, id) ?? id, disabled: false })),
  ...(current !== '' && nameOf(guests, current) === undefined
    ? [{ value: current, label: 'Missing guest', disabled: true }]
    : []),
];

export const witnessOptions = (guests: Guests, notes: Notes, note: Note | undefined) => {
  if (note === undefined) return [];
  const present = guests.filter(
    ({ id }) => id !== note.who && placedAt(notes, id, note.room, note.hour),
  );
  const stale = present.some(({ id }) => id === note.vouch) ? undefined : note.vouch;
  return [
    { value: '', label: 'Nobody', disabled: false },
    ...present.map(({ id }) => ({ value: id, label: nameOf(guests, id) ?? id, disabled: false })),
    ...(stale
      ? [
          {
            value: stale,
            label: nameOf(guests, stale) ?? 'Missing guest',
            disabled: true,
          },
        ]
      : []),
  ];
};

export const whoIssue = (guests: Guests, who: string): string | undefined =>
  nameOf(guests, who) === undefined ? 'This guest left the board. Choose another.' : undefined;

export const roomIssue = (
  guests: Guests,
  notes: Notes,
  note: Note | undefined,
): string | undefined => {
  if (note === undefined) return undefined;
  if (!note.room) return 'Choose a room.';
  const clash = notes.find(
    (other) =>
      other.who === note.who && other.hour === note.hour && other.room && other.room !== note.room,
  );
  if (clash === undefined) return undefined;
  return \`\${nameOf(guests, note.who) ?? 'This guest'} is also in the \${roomOf(clash.room)} at \${hourOf(note.hour)}.\`;
};

export const vouchIssue = (
  guests: Guests,
  notes: Notes,
  note: Note | undefined,
): string | undefined => {
  if (note === undefined || !note.vouch || !note.room) return undefined;
  const witness = nameOf(guests, note.vouch);
  if (witness === undefined) return 'This witness left the board.';
  if (vouched(guests, notes, note)) return undefined;
  return \`\${witness} was not in the \${roomOf(note.room)} at \${hourOf(note.hour)}.\`;
};

export const nextNote = (guests: Guests, notes: Notes): Note | undefined => {
  if (notes.length >= MAX_NOTES) return undefined;
  for (const hour of [CRIME_HOUR, '8', '10'])
    for (const { id } of guests)
      if (!notes.some((note) => note.who === id && note.hour === hour))
        return { who: id, floor: 'ground', room: 'lobby', hour, vouch: '' };
  return undefined;
};

export const nextGuest = (guests: Guests): Guest | undefined =>
  CAST.find(({ id }) => !guests.some((guest) => guest.id === id));
`;export{e as default};