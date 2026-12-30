var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { createTieForm, focusReceipt, injectForm, restartForm } from '@tiekit/form-solid';
import { PRESETS, REGIONS, SCOPES } from './Deploy/data';
import { isTaken, nameIssue, presetOf } from './Deploy/logic';
import { config, DeployForm, tie } from './Deploy/registry';
import styles from './Deploy.css?inline';

const START = {
  name: 'halden-web',
  framework: 'vite',
  root: './',
  build: 'vite build',
  output: 'dist',
  variables: [{ name: 'API_URL', value: 'https://api.example.com', scope: 'all' }],
  region: 'fra1',
  memory: 1024,
  protect: true,
};

const definition = tie
  .schema(
    z.object({
      name: z
        .string()
        .min(1, 'Name the project.')
        .max(52, 'Use 52 characters or fewer.')
        .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use lowercase letters, digits and single hyphens.'),
      framework: z.string(),
      root: z.string().regex(/^\\.?\\//, 'Start the path with ./'),
      build: z.string().min(1, 'Enter a build command.'),
      output: z.string().min(1, 'Enter the folder your build writes to.'),
      variables: z.array(z.object({ name: z.string(), value: z.string(), scope: z.string() })),
      region: z.string(),
      memory: z.number(),
      protect: z.boolean(),
    }),
  )
  .fields([
    {
      type: 'section',
      props: { title: 'Project' },
      fields: [
        {
          type: 'grid',
          props: { columns: { base: 1, sm: 2 } },
          fields: [
            { key: 'name', type: 'text', props: { label: 'Project name', autocomplete: 'off' } },
            {
              key: 'framework',
              type: 'select',
              props: { label: 'Framework preset', options: PRESETS },
            },
          ],
        },
      ],
    },
    {
      type: 'section',
      props: { title: 'Build settings' },
      fields: [
        {
          type: 'grid',
          props: { columns: { base: 1, sm: 2 } },
          fields: [
            { key: 'build', type: 'text', props: { label: 'Build command' } },
            { key: 'output', type: 'text', props: { label: 'Output directory' } },
            { key: 'root', type: 'text', props: { label: 'Root directory' } },
          ],
        },
      ],
    },
    {
      type: 'section',
      props: { title: 'Environment variables' },
      fields: [
        {
          key: 'variables',
          type: 'list',
          view: 'variables',
          fields: [
            { key: 'name', type: 'text', props: { label: 'Name', autocomplete: 'off' } },
            { key: 'value', type: 'text', props: { label: 'Value', autocomplete: 'off' } },
            { key: 'scope', type: 'select', props: { label: 'Environment', options: SCOPES } },
          ],
        },
      ],
    },
    {
      type: 'section',
      props: { title: 'Functions' },
      fields: [
        {
          type: 'grid',
          props: { columns: { base: 1, sm: 2 } },
          fields: [
            { key: 'region', type: 'select', props: { label: 'Region', options: REGIONS } },
            {
              key: 'memory',
              type: 'slider',
              props: { min: 512, max: 3072, step: 512 },
            },
            {
              key: 'protect',
              type: 'toggle',
              span: { base: 1, sm: 2 },
              props: { label: 'Require sign-in on preview deployments' },
            },
          ],
        },
      ],
    },
  ])
  .states(({ value, computed }) => ({
    memory: { props: { label: computed(() => \`Memory, \${value.memory()} MB\`) } },
    name: {
      check: async (name, { signal }) =>
        (await isTaken(name, signal))
          ? \`Your team already has a project named \${name}.\`
          : undefined,
    },
    'variables[].name': {
      check: () => nameIssue(value.variables() ?? [], value.variables.row()),
    },
  }))
  .onEdit('framework', (edit, { value, set }) => {
    const before = presetOf(edit.from);
    const next = presetOf(edit.to);
    if (!next) return;
    if (value.build() === before?.build) set('build', next.build);
    if (value.output() === before?.output) set('output', next.output);
  })
  .actions({
    deploy: async (project) => {
      await new Promise((resolve) => setTimeout(resolve, 700));
      return {
        url: \`\${project.name}.example.app\`,
        build: project.build,
        region: REGIONS.find(({ value }) => value === project.region)?.label ?? project.region,
        variables: project.variables.length,
      };
    },
  })
  .build();

await config.preload(definition);

export default function Deploy(): JSX.Element {
  const form = createTieForm(definition, { initial: START });
  const live = injectForm(form);
  const file = createMemo(() =>
    JSON.stringify(
      {
        name: live.value.name(),
        framework: live.value.framework() === 'other' ? null : live.value.framework(),
        root: live.value.root(),
        build: { command: live.value.build(), output: live.value.output() },
        env: (live.value.variables() ?? []).map((row) => row.name).filter(Boolean),
        functions: { region: live.value.region(), memory: live.value.memory() },
        previews: { protected: live.value.protect() },
      },
      null,
      2,
    ),
  );
  return (
    <section class="dp" data-showcase="deploy" aria-label="New project">
      <style>{styles}</style>
      <Show
        when={live.actions.deploy.result()}
        fallback={
          <div class="dp-body">
            <div class="dp-main">
              <header>
                <h2>Deploy a new project</h2>
                <p>
                  From <strong>halden/web</strong> on branch <strong>main</strong>
                </p>
              </header>
              <DeployForm form={form} idPrefix="deploy" action="deploy" class="dp-form">
                <button type="submit" class="dp-submit" disabled={live.actions.deploy.pending}>
                  {live.actions.deploy.pending ? 'Deploying…' : 'Deploy'}
                </button>
              </DeployForm>
            </div>
            <aside class="dp-side">
              <h3>project.json</h3>
              <pre tabindex="0" aria-label="Generated project.json">
                {file()}
              </pre>
            </aside>
          </div>
        }
      >
        {(result) => (
          <div
            class="dp-done"
            role="group"
            aria-labelledby="dp-done-title"
            ref={focusReceipt(form)}
          >
            <h2 id="dp-done-title">Your project is live</h2>
            <p class="dp-url">{result().url}</p>
            <pre>
              {[
                'Cloned halden/web (main)',
                \`Set \${result().variables} environment variables\`,
                \`Ran "\${result().build}"\`,
                \`Deployed functions to \${result().region}\`,
              ].join('\\n')}
            </pre>
            <button
              type="button"
              class="dp-submit"
              onClick={() => restartForm(form, { reset: () => form.load(START) })}
            >
              Deploy another
            </button>
          </div>
        )}
      </Show>
    </section>
  );
}
`;export{e as default};