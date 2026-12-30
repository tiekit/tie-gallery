var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Network } from './data';

export const Topology = (props: {
  readonly networks: readonly Network[];
  readonly active: string;
}): JSX.Element => {
  const x = (index: number) => ((index + 0.5) * 600) / props.networks.length;
  return (
    <svg class="nw-topology" viewBox="0 0 600 236" aria-hidden="true">
      <path class="nw-link" d="M300 50V88" />
      <For each={props.networks} keyed={false}>
        {(network, index) => (
          <path
            class="nw-link"
            data-on={network().id === props.active ? '' : undefined}
            data-off={network().internet ? undefined : ''}
            d={\`M300 118V146H\${x(index)}V172\`}
          />
        )}
      </For>
      <g class="nw-device">
        <rect x="256" y="20" width="88" height="30" rx="6" />
        <circle cx="272" cy="35" r="5" />
        <path d="M288 35H330" />
        <rect x="222" y="88" width="156" height="30" rx="4" />
        <path d="M236 98H364M236 108H364" stroke-dasharray="8 4" />
      </g>
      <text x="356" y="39">
        Gateway
      </text>
      <text x="390" y="107">
        Switch, 16 ports
      </text>
      <For each={props.networks} keyed={false}>
        {(network, index) => (
          <g class="nw-node" data-on={network().id === props.active ? '' : undefined}>
            <circle cx={x(index)} cy="184" r="12" />
            <text x={x(index)} y="188">
              {network().vlan}
            </text>
            <text x={x(index)} y="216">
              {network().name.length > 12 ? \`\${network().name.slice(0, 11)}…\` : network().name}
            </text>
          </g>
        )}
      </For>
    </svg>
  );
};
`;export{e as default};