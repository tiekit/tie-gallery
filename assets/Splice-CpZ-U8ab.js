var e=`/** @jsxImportSource @solidjs/web */
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { tie, SpliceForm } from './Splice/registry';
import styles from './Splice.css?inline';

const mark = z.number().int().min(0).max(12);
const edit = tie
  .fields([
    {
      key: 'title',
      type: 'text',
      schema: z.string().trim().min(1, 'Name your clip.').max(32, 'Use up to 32 characters.'),
      props: { label: 'Clip name' },
    },
    {
      key: 'cut',
      type: 'trim',
      schema: z
        .tuple([mark, mark])
        .refine(([start, end]) => end - start >= 2, 'Keep at least two seconds.')
        .refine(
          ([start, end]) => end - start <= 10,
          'The trailer can run for at most ten seconds.',
        ),
      props: { label: 'Trim the film' },
    },
  ])
  .defaults({ title: 'First light', cut: [2, 9] })
  .actions({
    save: {
      clearOnEdit: true,
      action: ({ title, cut: [start, end] }) => \`Saved “\${title}” from \${start}s to \${end}s.\`,
    },
  })
  .build();

export default function Splice(): JSX.Element {
  const form = createTieForm(edit);
  const live = injectForm(form);
  const duration = () => live.value.cut()[1] - live.value.cut()[0];
  return (
    <section class="cut-room" aria-label="Film editing bench">
      <style>{styles}</style>
      <header>
        <span>REEL 01 / 12 SEC</span>
        <b>24 FPS</b>
      </header>
      <h2>Sunrise rushes</h2>
      <SpliceForm form={form} idPrefix="splice" action="save" layoutStyle="none">
        <p>Drag either handle or use the arrow keys. Keep 2 to 10 seconds.</p>
        <footer>
          <strong>
            {duration()}s <small> / {duration() * 24} frames</small>
          </strong>
          <button type="button" onClick={() => form.reset()}>
            Reset
          </button>
          <button type="submit" disabled={live.actions.save.pending}>
            Save cut
          </button>
        </footer>
        <p role="status">{live.actions.save.result()}</p>
      </SpliceForm>
    </section>
  );
}
`;export{e as default};