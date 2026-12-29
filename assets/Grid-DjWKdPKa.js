var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, createSignal, For, onCleanup, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { hashLocation, urlSync } from '@tiekit/form/url';
import styles from './Grid.css?inline';
import { COLUMN_LABELS, GRID_ROWS, STATUS_LABELS, TAG_LABELS, type GridColumn } from './Grid/data';
import {
  activeFilterCount,
  GRID_DEFAULTS,
  gridDefinition,
  pageSizeFor,
  visibleRows,
  type Filters,
  type Sort,
} from './Grid/logic';
import { ProjectMark } from './Grid/marks';
import { gridConfig, GridForm } from './Grid/registry';

await gridConfig.preload(gridDefinition);

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

export default function Grid(): JSX.Element {
  const form = createTieForm(gridDefinition);
  const live = injectForm(form);

  urlSync(form, {
    fields: {
      'filters.q': { param: 'q' },
      'filters.status': { param: 'status' },
      'filters.tags': { param: 'tag' },
      'filters.from': { param: 'from' },
      'filters.to': { param: 'to' },
      'filters.min': { param: 'min' },
      'filters.max': { param: 'max' },
      'sort.by': { param: 'sort' },
      'sort.dir': { param: 'dir' },
      'page.size': { param: 'size' },
      'page.index': { param: 'page' },
    },
    history: 'push',
    location: hashLocation(),
  });

  const filters = (): Filters => ({
    q: live.value.filters.q() ?? '',
    status: live.value.filters.status() ?? 'all',
    tags: live.value.filters.tags() ?? [],
    from: live.value.filters.from() ?? GRID_DEFAULTS.filters.from,
    to: live.value.filters.to() ?? GRID_DEFAULTS.filters.to,
    min: live.value.filters.min() ?? GRID_DEFAULTS.filters.min,
    max: live.value.filters.max() ?? GRID_DEFAULTS.filters.max,
  });
  const sort = (): Sort => ({
    by: live.value.sort.by() ?? GRID_DEFAULTS.sort.by,
    dir: live.value.sort.dir() ?? GRID_DEFAULTS.sort.dir,
  });
  const pageSize = () => pageSizeFor(live.value.page.size());
  const sorted = createMemo(() => visibleRows(GRID_ROWS, filters(), sort()));
  const totalPages = createMemo(() => Math.max(1, Math.ceil(sorted().length / pageSize())));
  const page = (): number =>
    Math.min(Math.max(0, Math.trunc(live.value.page.index() ?? 0)), totalPages() - 1);
  const pageRows = createMemo(() =>
    sorted().slice(page() * pageSize(), page() * pageSize() + pageSize()),
  );
  const active = (): number => activeFilterCount(filters());
  const startRow = (): number => (sorted().length === 0 ? 0 : page() * pageSize() + 1);
  const endRow = (): number => Math.min(sorted().length, (page() + 1) * pageSize());

  const [expanded, setExpanded] = createSignal(false);
  const [copied, setCopied] = createSignal(false);
  const [manualLink, setManualLink] = createSignal('');
  let timer: ReturnType<typeof setTimeout> | undefined;
  onCleanup(() => clearTimeout(timer));
  const copyView = async () => {
    clearTimeout(timer);
    const url = window.location.href;
    setManualLink('');
    setCopied(false);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      timer = setTimeout(() => setCopied(false), 2000);
    } catch {
      setManualLink(url);
    }
  };
  const sortBy = (key: GridColumn) => {
    const { by, dir } = sort();
    const ascending = by === key ? dir === 'desc' : key === 'name' || key === 'status';
    form.set('sort', { by: key, dir: ascending ? 'asc' : 'desc' });
  };
  function SortHeader(props: { column: GridColumn }): JSX.Element {
    const selected = () => sort().by === props.column;
    const ascending = () => sort().dir === 'asc';
    return (
      <th
        scope="col"
        aria-sort={selected() ? (ascending() ? 'ascending' : 'descending') : undefined}
      >
        <span class="grid-compact-label">{COLUMN_LABELS[props.column]}</span>
        <button type="button" onClick={() => sortBy(props.column)}>
          {COLUMN_LABELS[props.column]}
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path
              d={
                selected()
                  ? ascending()
                    ? 'M8 14V2m-5 5 5-5 5 5'
                    : 'M8 2v12m-5-5 5 5 5-5'
                  : 'm5 6 3-3 3 3m-6 4 3 3 3-3'
              }
            />
          </svg>
        </button>
      </th>
    );
  }

  return (
    <section
      data-showcase="grid"
      class="grid-stage"
      aria-labelledby="grid-title"
      data-expanded={expanded() ? 'yes' : 'no'}
    >
      <style>{styles}</style>
      <header class="grid-head">
        <svg viewBox="0 0 40 40" aria-hidden="true" class="grid-emblem">
          <rect width="40" height="40" rx="11" fill="#414be1" />
          <path d="M7 23l13 7 13-7v4l-13 7-13-7z" fill="#a6adff" />
          <path d="M7 17l13 7 13-7v4l-13 7-13-7z" fill="#d5daff" />
          <path d="M7 14l13-7 13 7-13 7z" fill="white" />
        </svg>
        <h2 id="grid-title">Records index</h2>
        <span class="grid-count">{sorted().length}</span>
        <button
          class="grid-copy"
          type="button"
          onClick={() => void copyView()}
          aria-label="Copy view link"
          title="Copy a link with the current filters and sorting"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 15 6-6m-3-2 2-2a5 5 0 0 1 7 7l-3 3a5 5 0 0 1-6 1M12 17l-2 2a5 5 0 1 1-7-7l3-3a5 5 0 0 1 6-1" />
          </svg>
          <span aria-live="polite">{copied() ? 'Copied' : 'Copy view'}</span>
        </button>
      </header>
      <Show when={manualLink()}>
        <div class="grid-link">
          <input
            aria-label="View link"
            readonly
            value={manualLink()}
            onFocus={(event) => event.currentTarget.select()}
          />
          <button type="button" onClick={() => setManualLink('')}>
            Close
          </button>
        </div>
      </Show>
      <GridForm form={form} idPrefix="grid" class="grid-filters" layoutStyle="none">
        <button
          type="button"
          class="grid-disclosure"
          aria-label="Filters"
          aria-expanded={expanded() ? 'true' : 'false'}
          onClick={() => setExpanded(!expanded())}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M2 6h3m4 0h9M2 14h9m4 0h3" />
            <circle cx="7" cy="6" r="2" />
            <circle cx="13" cy="14" r="2" />
          </svg>
          Filters{' '}
          <Show when={active()}>
            <span>{active()}</span>
          </Show>
        </button>
        <button class="grid-reset" type="button" onClick={() => form.reset()}>
          Reset filters
        </button>
      </GridForm>

      <table class="grid-table">
        <caption>Projects matching the current filters</caption>
        <thead>
          <tr>
            <SortHeader column="name" />
            <SortHeader column="status" />
            <th scope="col">Owner</th>
            <th scope="col">Tags</th>
            <SortHeader column="score" />
            <SortHeader column="updated" />
          </tr>
        </thead>
        <tbody>
          <Show
            when={pageRows().length > 0}
            fallback={
              <tr>
                <td class="grid-empty" colspan="6">
                  <strong>No matching projects</strong>
                  <button type="button" onClick={() => form.reset()}>
                    Clear all filters
                  </button>
                </td>
              </tr>
            }
          >
            <For each={pageRows()}>
              {(row) => (
                <tr>
                  <th scope="row">
                    <div class="grid-project">
                      <ProjectMark id={row.id} />
                      <div>
                        <strong>{row.name}</strong>
                        <span>{row.note}</span>
                      </div>
                    </div>
                  </th>
                  <td>
                    <span class={\`grid-status grid-status--\${row.status}\`}>
                      {STATUS_LABELS[row.status]}
                    </span>
                  </td>
                  <td>
                    <div class="grid-owner">
                      <span aria-hidden="true" data-owner={row.owner[0]}>
                        {row.owner
                          .split(' ')
                          .map((word) => word[0])
                          .join('')}
                      </span>
                      {row.owner}
                    </div>
                  </td>
                  <td>
                    <div class="grid-row-tags">
                      <For each={row.tags}>{(tag) => <span>{TAG_LABELS[tag]}</span>}</For>
                    </div>
                  </td>
                  <td>
                    <div class="grid-score">
                      <span class="grid-meter" aria-hidden="true">
                        <i style={{ width: \`\${row.score}%\` }} />
                      </span>
                      <span>{row.score}</span>
                    </div>
                  </td>
                  <td>
                    <time datetime={row.updated}>{dateFormat.format(new Date(row.updated))}</time>
                  </td>
                </tr>
              )}
            </For>
          </Show>
        </tbody>
      </table>
      <footer class="grid-foot">
        <p role="status">
          Showing <strong>{startRow()}</strong>–<strong>{endRow()}</strong> of{' '}
          <strong>{sorted().length}</strong>
        </p>
        <nav class="grid-pager" aria-label="Project pages">
          <button
            type="button"
            aria-label="Previous"
            disabled={page() === 0}
            onClick={() => form.set('page.index', page() - 1)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M12 5l-5 5 5 5" />
            </svg>
          </button>
          <For each={Array.from({ length: totalPages() }, (_, index) => index)}>
            {(index) => (
              <button
                type="button"
                aria-label={\`Page \${index + 1}\`}
                aria-current={page() === index ? 'page' : undefined}
                onClick={() => form.set('page.index', index)}
              >
                {index + 1}
              </button>
            )}
          </For>
          <button
            type="button"
            aria-label="Next"
            disabled={page() >= totalPages() - 1}
            onClick={() => form.set('page.index', page() + 1)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M8 5l5 5-5 5" />
            </svg>
          </button>
        </nav>
      </footer>
    </section>
  );
}
`;export{e as default};