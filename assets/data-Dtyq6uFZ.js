var e=`export interface Guest {
  readonly id: string;
  readonly name: string;
}

export interface Note {
  readonly who: string;
  readonly floor: string;
  readonly room?: string | undefined;
  readonly hour: string;
  readonly vouch?: string | undefined;
}

export const CRIME_HOUR = '9';
export const CRIME_ROOM = 'library';
export const MAX_NOTES = 6;

export const HOURS = [
  { value: '8', label: '8 pm' },
  { value: '9', label: '9 pm' },
  { value: '10', label: '10 pm' },
];

export const FLOORS = [
  { value: 'upper', label: 'Upstairs' },
  { value: 'ground', label: 'Downstairs' },
];

export const ROOMS = [
  { value: 'library', label: 'Library', floor: 'upper' },
  { value: 'gallery', label: 'Gallery', floor: 'upper' },
  { value: 'terrace', label: 'Terrace', floor: 'upper' },
  { value: 'lobby', label: 'Lobby', floor: 'ground' },
  { value: 'kitchen', label: 'Kitchen', floor: 'ground' },
  { value: 'music', label: 'Music room', floor: 'ground' },
];

export const CAST: readonly Guest[] = [
  { id: 'ada', name: 'Ada Finch' },
  { id: 'bruno', name: 'Bruno Vale' },
  { id: 'cleo', name: 'Cleo Marsh' },
  { id: 'dov', name: 'Dov Quill' },
  { id: 'etta', name: 'Etta Rook' },
];

export const GUESTS: readonly Guest[] = CAST.slice(0, 4);

export const NOTES: readonly Note[] = [
  { who: 'ada', floor: 'ground', room: 'kitchen', hour: '9', vouch: 'bruno' },
  { who: 'bruno', floor: 'ground', room: 'kitchen', hour: '9', vouch: 'ada' },
  { who: 'cleo', floor: 'ground', room: 'music', hour: '9', vouch: '' },
  { who: 'dov', floor: 'ground', room: 'lobby', hour: '10', vouch: '' },
];

export const START = { guests: [...GUESTS], notes: [...NOTES], culprit: 'dov' };
`;export{e as default};