var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, For, Match, Show, Switch } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { coverage, CREW, DAYS, hours, shiftAt, SHIFTS, TIMES, type Shift } from './week';

function ShiftIcon(props: { shift: Shift }): JSX.Element {
  return (
    <svg
      viewBox="0 0 20 20"
      stroke="currentColor"
      fill="none"
      stroke-width="1.65"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <Switch fallback={<path d="M7 10h6" />}>
        <Match when={props.shift === 'Day'}>
          <circle cx="10" cy="10" r="3.5" />
          <path d="M10 1v2m0 14v2M1 10h2m14 0h2M3.6 3.6 5 5m10 10 1.4 1.4m0-12.8L15 5M5 15l-1.4 1.4" />
        </Match>
        <Match when={props.shift === 'Swing'}>
          <path d="M1.5 13h17M5 17h10M5 13a5 5 0 0 1 10 0m-5-8V3M4 7 2.6 5.6M16 7l1.4-1.4" />
        </Match>
        <Match when={props.shift === 'Night'}>
          <path d="M17.6 12a8 8 0 0 1-10-10 8 8 0 1 0 10 10Z" />
          <path d="M14.5 2v5m-2.5-2.5h5" />
        </Match>
      </Switch>
    </svg>
  );
}

export const ShiftMatrix = defineField(
  (f: FieldOf<readonly Shift[]>) => {
    const plan = () => f.value ?? [];
    const gaps = createMemo(() => DAYS.map((_, day) => coverage(plan(), day)));
    const edit = (index: number, slot: number): void => {
      const next = [...plan()];
      next[index] = SHIFTS[slot] ?? 'Off';
      f.setValue(next);
    };
    return (
      <>
        <ul class="air-legend" aria-label="Shift times">
          <For each={SHIFTS}>
            {(shift) => (
              <li data-slot={shift}>
                <ShiftIcon shift={shift} />
                <b>{shift}</b> {TIMES[shift]}
              </li>
            )}
          </For>
        </ul>
        <div class="air-scroll">
          <table class="air-table" aria-label="Studio shifts">
            <thead>
              <tr>
                <th scope="col">Crew</th>
                <For each={DAYS}>
                  {(name, index) => (
                    <th scope="col">
                      <abbr title={name}>{name.slice(0, 3)}</abbr>
                      <b>{14 + index()}</b>
                    </th>
                  )}
                </For>
                <th scope="col">Hrs</th>
              </tr>
            </thead>
            <tbody>
              <For each={CREW}>
                {(person, row) => {
                  const total = () => hours(plan(), row());
                  return (
                    <tr>
                      <th scope="row">
                        <div class="air-person">
                          <span class="air-avatar" aria-hidden="true">
                            {person.name
                              .split(' ')
                              .map((word) => word[0])
                              .join('')}
                          </span>
                          <div>
                            <b>{person.name}</b>
                            <small>{person.role}</small>
                          </div>
                        </div>
                      </th>
                      <For each={DAYS}>
                        {(day, column) => {
                          const index = () => row() * DAYS.length + column();
                          const shift = () => shiftAt(plan(), row(), column());
                          const flagged = () => {
                            const gap = gaps()[column()];
                            return gap
                              ? shift() === (gap.duplicate ? gap.shift : 'Off')
                              : total() > 40 && shift() !== 'Off';
                          };
                          return (
                            <td>
                              <div class="air-cell" data-slot={shift()}>
                                <ShiftIcon shift={shift()} />
                                <span aria-hidden="true">{TIMES[shift()].slice(0, 2)}</span>
                                <select
                                  aria-label={\`\${person.name}, \${day}\`}
                                  aria-invalid={
                                    flagged() && f.messages.length > 0 ? 'true' : undefined
                                  }
                                  aria-describedby={
                                    flagged() && f.messages.length > 0 ? f.ids.error : undefined
                                  }
                                  name={\`shift-\${index()}\`}
                                  disabled={f.control.disabled || f.control.readOnly}
                                  onChange={(event) =>
                                    edit(index(), event.currentTarget.selectedIndex)
                                  }
                                  onBlur={() => f.markTouched()}
                                >
                                  <For each={SHIFTS}>
                                    {(slot) => (
                                      <option value={slot} selected={slot === shift()}>
                                        {slot} {TIMES[slot]}
                                      </option>
                                    )}
                                  </For>
                                </select>
                              </div>
                            </td>
                          );
                        }}
                      </For>
                      <td class="air-hours" data-over={total() > 40}>
                        {total()}
                      </td>
                    </tr>
                  );
                }}
              </For>
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Coverage</th>
                <For each={DAYS}>
                  {(name, day) => (
                    <td>
                      <Show
                        when={gaps()[day()]}
                        fallback={
                          <svg
                            class="air-tick"
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            role="img"
                            aria-label={\`\${name} covered\`}
                          >
                            <path d="m2 8 4 4 8-8" />
                          </svg>
                        }
                      >
                        {(gap) => (
                          <span
                            class="air-gap"
                            role="img"
                            aria-label={\`\${name} \${gap().shift} \${gap().duplicate ? 'double booked' : 'open'}\`}
                          >
                            {gap().duplicate ? '2×' : '!'} <ShiftIcon shift={gap().shift} />
                          </span>
                        )}
                      </Show>
                    </td>
                  )}
                </For>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
        <Show when={f.messages[0]}>
          {(message) => (
            <p class="air-error" id={f.ids.error} role="alert">
              {message()}
            </p>
          )}
        </Show>
      </>
    );
  },
  { errorSink: 'self' },
);
`;export{e as default};