var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, createSignal, For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { DHCP, LEASES, NETWORKS, PREFIXES, type Network as Net } from './Network/data';
import {
  addressIssue,
  cidr,
  gatewayIssue,
  leasesIn,
  nextNetwork,
  rangeOf,
  subnetOf,
  toNumber,
} from './Network/logic';
import { config, NetworkForm, tie } from './Network/registry';
import { Topology } from './Network/topology';
import styles from './Network.css?inline';

const network = z.object({
  id: z.string(),
  name: z.string().trim().min(1, 'Name the network.').max(32, 'Use 32 characters or fewer.'),
  gateway: z.string(),
  prefix: z.string(),
  vlan: z
    .number('Enter a VLAN ID.')
    .int('Use a whole number.')
    .min(1, 'Use 1–4094.')
    .max(4094, 'Use 1–4094.'),
  dhcp: z.string('Choose a DHCP mode.'),
  auto: z.boolean(),
  start: z.string(),
  stop: z.string(),
  relay: z.string(),
  lease: z.string(),
  isolated: z.boolean(),
  internet: z.boolean(),
});

const definition = tie
  .schema(network.extend({ others: z.array(network) }))
  .fields([
    { key: 'id', type: 'text', hidden: true },
    { key: 'others', type: 'list', hidden: true },
    { key: 'name', type: 'text', props: { label: 'Name', autocomplete: 'off' } },
    {
      type: 'section',
      props: { title: 'Addressing', headingLevel: 3 },
      fields: [
        {
          key: 'gateway',
          type: 'text',
          props: { label: 'Gateway IP', inputMode: 'decimal', autocomplete: 'off' },
        },
        { key: 'prefix', type: 'select', props: { label: 'Subnet size', options: PREFIXES } },
        { key: 'vlan', type: 'number', props: { label: 'VLAN ID', min: 1, max: 4094 } },
      ],
    },
    {
      type: 'section',
      props: { title: 'DHCP', headingLevel: 3 },
      fields: [
        { key: 'dhcp', type: 'toggleGroup', props: { label: 'Mode', options: DHCP } },
        { key: 'relay', type: 'text', props: { label: 'DHCP server IP', autocomplete: 'off' } },
        { key: 'auto', type: 'toggle', props: { label: 'Automatic range' } },
        { key: 'start', type: 'text', props: { label: 'First address', autocomplete: 'off' } },
        { key: 'stop', type: 'text', props: { label: 'Last address', autocomplete: 'off' } },
        { key: 'lease', type: 'select', props: { label: 'Lease time', options: LEASES } },
      ],
    },
    {
      type: 'section',
      props: { title: 'Access', headingLevel: 3 },
      fields: [
        { key: 'isolated', type: 'toggle', props: { label: 'Block other networks' } },
        { key: 'internet', type: 'toggle', props: { label: 'Allow internet access' } },
      ],
    },
  ])
  .states(({ value, any, not }) => {
    const manual = any(not(value.dhcp.is('server')), value.auto.is(true));
    return {
      gateway: { check: (ip) => gatewayIssue(ip, value.prefix(), value.others() ?? []) },
      vlan: {
        disabled: value.id.is('default'),
        check: (vlan) => {
          const used = value.others()?.find((other) => other.vlan === vlan);
          return used ? \`\${used.name} already uses VLAN \${vlan}.\` : undefined;
        },
      },
      relay: {
        hidden: not(value.dhcp.is('relay')),
        check: (ip) =>
          value.dhcp() === 'relay' && toNumber(ip) === undefined
            ? 'Enter the IPv4 address of your DHCP server.'
            : undefined,
      },
      auto: { hidden: not(value.dhcp.is('server')) },
      lease: { hidden: not(value.dhcp.is('server')) },
      start: {
        hidden: manual,
        check: (ip) =>
          value.dhcp() === 'server' ? addressIssue(ip, value.gateway(), value.prefix()) : undefined,
      },
      stop: {
        hidden: manual,
        check: (ip) => {
          if (value.dhcp() !== 'server') return undefined;
          const issue = addressIssue(ip, value.gateway(), value.prefix());
          if (issue) return issue;
          return (toNumber(ip) ?? 0) < (toNumber(value.start() ?? '') ?? 0)
            ? 'Use an address after the first one.'
            : undefined;
        },
      },
    };
  })
  .onEdit('gateway', (edit, { value, set }) => {
    const range = value.auto() && rangeOf(edit.to ?? '', value.prefix() ?? '24');
    if (!range) return;
    set('start', range.start);
    set('stop', range.stop);
  })
  .onEdit('prefix', (edit, { value, set }) => {
    const range = value.auto() && rangeOf(value.gateway() ?? '', edit.to ?? '24');
    if (!range) return;
    set('start', range.start);
    set('stop', range.stop);
  })
  .onEdit('auto', (edit, { value, set }) => {
    const range = edit.to && rangeOf(value.gateway() ?? '', value.prefix() ?? '24');
    if (!range) return;
    set('start', range.start);
    set('stop', range.stop);
  })
  .actions({ apply: ({ others: _others, ...saved }) => saved })
  .build();

await config.preload(definition);

const sheetOf = (all: readonly Net[], id: string) => ({
  ...(all.find((entry) => entry.id === id) ?? all[0]!),
  others: all.filter((entry) => entry.id !== id),
});

const withEntry = (all: readonly Net[], entry: Partial<Net>): readonly Net[] => {
  const at = all.findIndex(({ id }) => id === entry.id);
  const current = all[at];
  if (!current) return all;
  return [...all.slice(0, at), { ...current, ...entry }, ...all.slice(at + 1)];
};

const NAV = [
  { label: 'Dashboard', d: 'M4 4h5v7H4zM11 4h5v4h-5zM11 10h5v6h-5zM4 13h5v3H4z' },
  { label: 'Devices', d: 'M3 7h14v6H3zM6 10h1M9 10h1' },
  { label: 'Clients', d: 'M4 4h12v9H4zM7 16h6' },
  { label: 'Settings', d: 'M3 6h14M3 14h14M7 4v4M13 12v4' },
];

export default function Network(): JSX.Element {
  const [saved, setSaved] = createSignal<readonly Net[]>(NETWORKS);
  const form = createTieForm(definition, { initial: sheetOf(NETWORKS, 'staff') });
  const live = injectForm(form);
  const id = () => live.value.id() ?? '';
  const dirty = () => live.state.dirty();
  const rows = createMemo<readonly Net[]>(() => {
    const draft = live.state.value();
    return withEntry(saved(), draft);
  });
  const open = (all: readonly Net[], next: string): void => form.load(sheetOf(all, next));
  const add = (): void => {
    const created = nextNetwork(saved());
    const all = [...saved(), created];
    setSaved(all);
    open(all, created.id);
  };
  const draft = () => rows().find((entry) => entry.id === id()) ?? rows()[0]!;
  const share = () => {
    const subnet = subnetOf(draft().gateway, draft().prefix);
    return subnet ? Math.min(100, (leasesIn(draft()) / subnet.size) * 100) : 0;
  };
  return (
    <section class="nw" data-showcase="network" aria-label="Network console">
      <style>{styles}</style>
      <div class="nw-rail" aria-hidden="true">
        <For each={NAV}>
          {(item) => (
            <svg viewBox="0 0 20 20" data-on={item.label === 'Settings' ? '' : undefined}>
              <path d={item.d} />
            </svg>
          )}
        </For>
      </div>
      <div class="nw-main">
        <header>
          <h2>Networks</h2>
          <span>Halden Office</span>
          <button type="button" class="nw-new" disabled={dirty()} onClick={add}>
            Create network
          </button>
        </header>
        <div class="nw-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">VLAN</th>
                <th scope="col">Subnet</th>
                <th scope="col">DHCP</th>
                <th scope="col">Leases</th>
              </tr>
            </thead>
            <tbody>
              <For each={rows()} keyed={false}>
                {(row) => (
                  <tr data-on={row().id === id() ? '' : undefined}>
                    <th scope="row">
                      <button
                        type="button"
                        aria-pressed={row().id === id() ? 'true' : 'false'}
                        disabled={dirty() && row().id !== id()}
                        onClick={() => row().id === id() || open(saved(), row().id)}
                      >
                        {row().name || 'Unnamed'}
                      </button>
                    </th>
                    <td>{row().vlan}</td>
                    <td>{cidr(row().gateway, row().prefix)}</td>
                    <td>{DHCP.find((mode) => mode.value === row().dhcp)?.label}</td>
                    <td>{leasesIn(row()) || '–'}</td>
                  </tr>
                )}
              </For>
            </tbody>
          </table>
        </div>
        <Topology networks={rows()} active={id()} />
      </div>
      <div class="nw-sheet">
        <div class="nw-pool">
          <div>
            <strong>{cidr(draft().gateway, draft().prefix)}</strong>
            <span>{leasesIn(draft()).toLocaleString('en-US')} leases</span>
          </div>
          <div class="nw-meter" aria-hidden="true">
            <i style={{ width: \`\${share()}%\` }} />
          </div>
          <Show when={draft().dhcp === 'server'}>
            <span>
              {draft().start} – {draft().stop}
            </span>
          </Show>
        </div>
        <NetworkForm
          form={form}
          idPrefix="network"
          action="apply"
          class="nw-form"
          onSubmitted={(submitted) => {
            if (!submitted.ok) return;
            const { result } = submitted;
            const all = withEntry(saved(), result);
            setSaved(all);
            open(all, result.id);
          }}
        >
          <footer>
            <span role="status">{dirty() ? 'Unsaved changes' : 'Up to date'}</span>
            <button type="button" disabled={!dirty()} onClick={() => open(saved(), id())}>
              Discard
            </button>
            <button type="submit" disabled={!dirty() || live.actions.apply.pending}>
              Apply changes
            </button>
          </footer>
        </NetworkForm>
      </div>
    </section>
  );
}
`;export{e as default};