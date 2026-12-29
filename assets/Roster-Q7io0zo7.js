var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { tie, RosterForm, rosterConfig } from './Roster/registry';
import { CREW, DAYS, DRAFT, problem, SHIFTS } from './Roster/week';
import styles from './Roster.css?inline';

const schedule = tie
  .fields([
    {
      key: 'week',
      type: 'rota',
      wrap: 'none',
      schema: z.array(z.enum(SHIFTS)).length(CREW.length * DAYS.length),
      props: { label: 'Weekly shifts' },
    },
  ])
  .defaults({ week: DRAFT })
  .states(({ computed, value }) => ({
    week: { check: problem },
    shifts: { value: computed(() => value.week().filter((slot) => slot !== 'Off').length) },
  }))
  .actions({
    publish: { clearOnEdit: true, action: ({ shifts }) => ({ hours: shifts * 8 }) },
  })
  .build();

await rosterConfig.preload(schedule);

export default function Roster(): JSX.Element {
  const form = createTieForm(schedule);
  const live = injectForm(form);
  const published = () => live.actions.publish.result();
  return (
    <section class="air-studio" aria-labelledby="air-title">
      <style>{styles}</style>
      <header class="air-mast">
        <div>
          <div class="air-station">
            <svg viewBox="0 0 53 24" aria-hidden="true">
              <For each={[4, 9, 17, 10, 6, 13, 22, 17, 8, 5, 13, 8, 3]}>
                {(height, index) => (
                  <rect x={index() * 4} y={12 - height / 2} width="2.5" height={height} rx="1.25" />
                )}
              </For>
            </svg>
            Wave FM
          </div>
          <h2 id="air-title">Studio roster</h2>
        </div>
        <div class="air-date">
          <strong>14–20 June 2027</strong>
          <span>
            {live.value.shifts()} shifts · {(live.value.shifts() ?? 0) * 8} hours
          </span>
        </div>
      </header>
      <RosterForm form={form} idPrefix="roster" action="publish" layoutStyle="none">
        <footer class="air-actions">
          <p role="status">
            <Show when={published()} fallback="Edit any cell. One host per shift, 40h max each.">
              {(saved) => (
                <>
                  <strong>Week published</strong> · {saved().hours} hours on air
                </>
              )}
            </Show>
          </p>
          <button type="button" onClick={() => form.reset()}>
            Reset
          </button>
          <button type="submit" disabled={live.actions.publish.pending || Boolean(published())}>
            Publish week
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              aria-hidden="true"
            >
              <path d="M3 10h14m-6-6 6 6-6 6" />
            </svg>
          </button>
        </footer>
      </RosterForm>
    </section>
  );
}
`;export{e as default};