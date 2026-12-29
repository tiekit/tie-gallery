var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { createTieForm, injectForm, focusReceipt, restartForm } from '@tiekit/form-solid';
import { tie, RelayForm } from './Relay/registry';
import styles from './Relay.css?inline';

const sky = {
  Lyra: [
    [120, 58],
    [138, 106],
    [192, 116],
    [200, 179],
    [146, 168],
    [138, 106],
  ],
  Cassiopeia: [
    [61, 109],
    [101, 161],
    [146, 90],
    [196, 146],
    [241, 65],
  ],
  Orion: [
    [109, 61],
    [144, 108],
    [159, 116],
    [173, 124],
    [208, 189],
    [111, 170],
    [144, 108],
    [199, 59],
  ],
} as const;

const station = tie
  .fields([
    {
      key: 'call',
      type: 'text',
      schema: z.string().trim().min(1, 'Enter a call sign.').max(16, 'Use up to 16 characters.'),
      props: { label: 'Call sign' },
    },
  ])
  .build();

const atlas = tie
  .fields([
    {
      key: 'target',
      type: 'radio',
      schema: z.enum(['Lyra', 'Cassiopeia', 'Orion'], 'Choose a constellation.'),
      props: {
        label: 'Constellation',
        options: Object.keys(sky).map((value) => ({ value, label: value })),
      },
    },
  ])
  .build();

function observation() {
  let offline = true;
  return tie
    .fields([
      { key: 'station', mount: station },
      {
        key: 'atlas',
        mount: async () => {
          await new Promise((resolve) => setTimeout(resolve, 400));
          if (offline) {
            offline = false;
            throw new Error('Signal lost');
          }
          return atlas;
        },
      },
    ])
    .actions({ point: (input) => \`\${input.station.call} locked onto \${input.atlas.target}.\` })
    .build();
}

export default function Relay(): JSX.Element {
  const form = createTieForm(observation());
  const live = injectForm(form);
  const stars = () => sky[live.value.atlas.target() ?? 'Lyra'];
  return (
    <section class="rx-night" aria-label="Remote observatory">
      <style>{styles}</style>
      <svg
        viewBox="0 0 300 300"
        aria-label={live.value.atlas.target() ?? 'Preview of Lyra'}
        role="img"
      >
        <g fill="none" stroke="#6073a4" stroke-width=".7">
          <circle cx="150" cy="150" r="141" />
          <circle cx="150" cy="150" r="109" />
          <circle cx="150" cy="150" r="65" />
          <path d="M0 150H300M150 0V300M45 45L255 255M45 255L255 45" />
          <circle cx="150" cy="150" r="133" stroke-width="5" stroke-dasharray="1 6" />
        </g>
        <For each={Array.from({ length: 95 }, (_, i) => i)}>
          {(i) => (
            <circle
              cx={150 + Math.sin(i * 13) * Math.sqrt(i) * 13}
              cy={150 + Math.cos(i * 13) * Math.sqrt(i) * 13}
              r={(i % 3) * 0.45 + 0.35}
              fill="#ebeaff"
            />
          )}
        </For>
        <polyline
          points={stars()
            .map((p) => p.join(','))
            .join(' ')}
          fill="none"
          stroke="#72ebe3"
          stroke-width="1.6"
        />
        <For each={stars()}>
          {(p) => (
            <circle cx={p[0]} cy={p[1]} r="4" fill="#faf9db" stroke="#73efe8" stroke-width="2" />
          )}
        </For>
        <text x="150" y="237" text-anchor="middle" fill="#a7f6f2">
          {live.value.atlas.target() ?? 'Lyra'}
        </text>
      </svg>
      <div class="rx-console">
        <small>REMOTE OBSERVATORY / 04</small>
        <h2>Night shift</h2>
        <Show
          when={live.actions.point.result()}
          fallback={
            <RelayForm form={form} idPrefix="relay" action="point" layoutStyle="none">
              <button
                type="submit"
                disabled={live.actions.point.pending || live.loadState('atlas') !== 'loaded'}
              >
                Point telescope
              </button>
              <Show when={live.loadState('atlas') !== 'loaded'}>
                <p>The first connection drops on purpose. Your call sign survives a retry.</p>
              </Show>
            </RelayForm>
          }
        >
          {(message) => (
            <div ref={focusReceipt(form)} role="group" aria-labelledby="rx-result">
              <p id="rx-result">{message()}</p>
              <button type="button" onClick={() => restartForm(form)}>
                New observation
              </button>
            </div>
          )}
        </Show>
      </div>
    </section>
  );
}
`;export{e as default};