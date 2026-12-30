var e=`/** @jsxImportSource @solidjs/web */
import { createEffect, createSignal, For, onSettled } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Guest, Note } from './data';
import { nameOf, vouchIssue } from './logic';

type Kind = 'who' | 'room' | 'vouch';

interface Thread {
  readonly kind: Kind;
  readonly from: string;
  readonly to: string;
  readonly note: number;
  readonly frayed: boolean;
}

interface Line extends Thread {
  readonly d: string;
  readonly ends: readonly (readonly [number, number])[];
}

const threadsOf = (guests: readonly Guest[], notes: readonly Note[]): Thread[] =>
  notes.flatMap((note, index) => {
    const threads: Thread[] = [];
    if (nameOf(guests, note.who))
      threads.push({
        kind: 'who',
        from: \`guest:\${note.who}\`,
        to: \`who:\${index}\`,
        note: index,
        frayed: false,
      });
    if (note.room)
      threads.push({
        kind: 'room',
        from: \`out:\${index}\`,
        to: \`room:\${note.room}\`,
        note: index,
        frayed: false,
      });
    if (nameOf(guests, note.vouch))
      threads.push({
        kind: 'vouch',
        from: \`guest:\${note.vouch}\`,
        to: \`vouch:\${index}\`,
        note: index,
        frayed: vouchIssue(guests, notes, note) !== undefined,
      });
    return threads;
  });

export const Strings = (props: {
  readonly guests: readonly Guest[];
  readonly notes: readonly Note[];
  readonly active: number | undefined;
}): JSX.Element => {
  let svg: SVGSVGElement | undefined;
  let threads: readonly Thread[] = [];
  const [lines, setLines] = createSignal<readonly Line[]>([]);

  const measure = (): void => {
    const board = svg?.parentElement;
    if (!board) return;
    const origin = board.getBoundingClientRect();
    const pins = new Map(
      [...board.querySelectorAll<HTMLElement>('[data-pin]')].map((element) => {
        const box = element.getBoundingClientRect();
        const pin = element.dataset['pin'] ?? '';
        const side = pin.startsWith('guest:') ? box.right - 9 : box.left + 9;
        const drop = pin.startsWith('room:') ? 10 : box.height / 2;
        return [pin, [side - origin.left, box.top + drop - origin.top] as const] as const;
      }),
    );
    setLines(
      threads.flatMap((thread) => {
        const from = pins.get(thread.from);
        const to = pins.get(thread.to);
        if (!from || !to) return [];
        const sag = 8 + Math.abs(to[0] - from[0]) * 0.08;
        const middle = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + sag];
        const d = \`M\${from.join(' ')}Q\${middle.join(' ')} \${to.join(' ')}\`;
        return [{ ...thread, d, ends: [from, to] }];
      }),
    );
  };

  createEffect(
    () => threadsOf(props.guests, props.notes),
    (next) => {
      threads = next;
      const frame = requestAnimationFrame(measure);
      return () => cancelAnimationFrame(frame);
    },
  );
  onSettled(() => {
    if (typeof ResizeObserver !== 'function' || !svg?.parentElement) return;
    const watcher = new ResizeObserver(measure);
    watcher.observe(svg.parentElement);
    for (const element of svg.parentElement.querySelectorAll('.rs-form > *'))
      watcher.observe(element);
    return () => watcher.disconnect();
  });

  return (
    <svg
      ref={(element) => {
        svg = element;
      }}
      class="rs-strings"
      aria-hidden="true"
      data-focus={props.active === undefined ? undefined : ''}
    >
      <For each={lines()} keyed={false}>
        {(line) => (
          <g
            data-kind={line().kind}
            data-frayed={line().frayed ? '' : undefined}
            data-lit={line().note === props.active ? '' : undefined}
          >
            <path d={line().d} />
            <For each={line().ends} keyed={false}>
              {(end) => <circle cx={end()[0]} cy={end()[1]} r="4.5" />}
            </For>
          </g>
        )}
      </For>
    </svg>
  );
};
`;export{e as default};