var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import { createPrimitive } from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import {
  slider,
  type SliderGrip,
  type SliderDrag,
  type SliderValue,
} from '@tiekit/form/primitives';

export const Strip = defineField((f: FieldOf<SliderValue, { readonly label?: string }>) => {
  const api = createPrimitive(slider, f, {
    min: 0,
    max: 12,
    step: 1,
    minGap: 2,
    largeStep: 3,
    valueText: (n) => (n === 1 ? '1 second' : \`\${n} seconds\`),
    messages: { thumb: (_, which) => (which === 'minimum' ? 'In point' : 'Out point') },
  });
  const pull = ({ element, value }: SliderGrip): SliderDrag => {
    const width = element.parentElement?.getBoundingClientRect().width ?? 1;
    return { move: ({ dx }) => value + (dx * api.max()) / width };
  };
  return (
    <div {...api.rangeProps()} aria-labelledby={f.ids.label} class="cut-track">
      <div class="cut-film" aria-hidden="true">
        <For each={[0, 1, 2, 3, 4, 5, 6, 7]}>
          {(i) => (
            <svg viewBox="0 0 72 94" preserveAspectRatio="none">
              <rect width="72" height="94" fill={\`hsl(\${18 + i * 3} 94% \${68 + i * 2}%)\`} />
              <circle cx={14 + i * 6} cy={64 - i * 7} r="13" fill="#fff7ba" />
              <path d="M0 65L23 42 36 50 58 29 72 42V94H0" fill="#b84e48" />
              <path d="M0 56L24 69 50 48 72 53V94H0" fill="#663650" />
              <path d="M0 68Q44 83 72 62V94H0" fill="#30253d" />
              <g transform={\`translate(\${62 - i * 7} 74)\`} fill="#1c182a">
                <path d="M0 -42L-8 -17H-4L-12 0H12L4 -17H8Z" />
                <rect x="-2" width="4" height="12" />
              </g>
            </svg>
          )}
        </For>
      </div>
      <div class="cut-window" style={api.fillStyle()} aria-hidden="true" />
      <For each={[0, 1]}>
        {(i) => (
          <div
            {...api.thumbProps(i)}
            {...api.dragProps(i, pull)}
            class="cut-grip"
            style={{ left: \`\${((api.values()[i] ?? 0) / api.max()) * 100}%\` }}
          >
            <span>{api.values()[i]}s</span>
          </div>
        )}
      </For>
    </div>
  );
});
`;export{e as default};