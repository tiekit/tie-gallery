var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { CRIME_HOUR, CRIME_ROOM, FLOORS, HOURS, ROOMS, type Guest, type Note } from './data';
import { nameOf } from './logic';

interface Look {
  readonly paper: string;
  readonly coat: string;
  readonly hair: JSX.Element;
}

const LOOKS: Readonly<Record<string, () => Look>> = {
  ada: () => ({
    paper: '#f4b8a6',
    coat: '#fffaf0',
    hair: (
      <path
        d="M19 25c-5-13 3-20 13-20s18 7 13 20c-2-7-6-9-13-9s-11 2-13 9zM25 7c-3-7 17-7 14 0z"
        fill="#7b2d26"
      />
    ),
  }),
  bruno: () => ({
    paper: '#a9cfe0',
    coat: '#1d2b44',
    hair: (
      <>
        <path d="M20 22c-1-9 4-14 12-14s13 5 12 14c-3-5-6-7-12-7s-9 2-12 7z" fill="#22201f" />
        <path d="M26 33c2-3 10-3 12 0-3 1-4 0-6 0s-3 1-6 0z" fill="#22201f" />
      </>
    ),
  }),
  cleo: () => ({
    paper: '#f2d272',
    coat: '#7a3f8f',
    hair: (
      <path
        d="M17 40V22C17 10 24 6 32 6s15 4 15 16v18h-6V23c-5 0-9-2-11-5-1 3-4 5-7 5v17z"
        fill="#1f1a2b"
      />
    ),
  }),
  dov: () => ({
    paper: '#b9d6ae',
    coat: '#a3322b',
    hair: (
      <>
        <path d="M19 16h26v5H19z" fill="#e4b04a" />
        <path d="M21 5h22v12H21z" fill="#a3322b" />
      </>
    ),
  }),
  etta: () => ({
    paper: '#d6c2ea',
    coat: '#1f6b5d',
    hair: (
      <>
        <path d="M19 26C16 12 23 7 32 7s16 5 13 19c-2-8-5-11-13-11s-11 3-13 11z" fill="#c9c4bb" />
        <g fill="none" stroke="#2b2a28" stroke-width="1.4">
          <circle cx="27.5" cy="26" r="3.5" />
          <circle cx="36.5" cy="26" r="3.5" />
        </g>
      </>
    ),
  }),
};

export const paperOf = (id: string): string => LOOKS[id]?.().paper ?? '#d8d3c6';

export const Portrait = (props: { readonly id: string }): JSX.Element => {
  const look = () => LOOKS[props.id]?.();
  return (
    <svg class="rs-portrait" viewBox="0 0 64 60" aria-hidden="true">
      <rect width="64" height="60" fill={paperOf(props.id)} />
      <path d="M8 60c1-13 11-18 24-18s23 5 24 18z" fill={look()?.coat ?? '#68645a'} />
      <path d="M27 36h10v8c-2 4-8 4-10 0z" fill="#d99c78" />
      <ellipse cx="32" cy="25" rx="11.5" ry="13.5" fill="#eebb95" />
      <path
        d="M27.5 25v1.5M36.5 25v1.5M29 32.5c2 1 4 1 6 0"
        stroke="#3a2620"
        stroke-width="1.7"
        stroke-linecap="round"
        fill="none"
      />
      {look()?.hair}
    </svg>
  );
};

const PROPS: Readonly<Record<string, string>> = {
  library: 'M6 6h22v26H6zM6 14h22M6 23h22M10 7v7M15 7v7M22 7v7M12 15v8M19 15v8M9 24v8M17 24v8',
  gallery: 'M6 8h18v14H6zM9 19l5-6 3 3 2-2 3 5M31 12h9v12h-9z',
  terrace: 'M4 22h34M8 22v10M16 22v10M24 22v10M32 22v10M30 8a5 5 0 1 0 5 6 5 5 0 0 1-5-6z',
  lobby: 'M6 32V20h26v12M4 20h30M12 20v-3a5 5 0 0 1 10 0v3M17 12v-2',
  kitchen: 'M6 16h28v16H6zM6 21h28M12 26h16M11 16v-5h9v5M20 12h6',
  music: 'M5 14h30v8H5zM9 22v10M31 22v10M10 14v5M15 14v5M20 14v5M25 14v5M30 14v5',
};

export const Hotel = (props: {
  readonly guests: readonly Guest[];
  readonly notes: readonly Note[];
}): JSX.Element => {
  const inside = (room: string) =>
    props.notes.filter((note) => note.room === room && nameOf(props.guests, note.who));
  return (
    <div class="rs-hotel" role="group" aria-label="Hotel Alba floor plan">
      <h3>Hotel Alba</h3>
      <For each={FLOORS}>
        {(floor) => (
          <div class="rs-floor">
            <span class="rs-floor-name">{floor.label}</span>
            <For each={ROOMS.filter((room) => room.floor === floor.value)}>
              {(room) => (
                <div class="rs-room" data-pin={\`room:\${room.value}\`} data-room={room.value}>
                  <svg viewBox="0 0 44 36" aria-hidden="true">
                    <path d={PROPS[room.value]} />
                  </svg>
                  <strong>{room.label}</strong>
                  <Show when={room.value === CRIME_ROOM}>
                    <em>Pear taken at {CRIME_HOUR} pm</em>
                  </Show>
                  <ul>
                    <For each={inside(room.value)} keyed={false}>
                      {(note) => (
                        <li style={{ background: paperOf(note().who) }}>
                          {nameOf(props.guests, note().who)?.split(' ')[0]}{' '}
                          {HOURS.find((hour) => hour.value === note().hour)?.value}
                        </li>
                      )}
                    </For>
                  </ul>
                </div>
              )}
            </For>
          </div>
        )}
      </For>
    </div>
  );
};
`;export{e as default};