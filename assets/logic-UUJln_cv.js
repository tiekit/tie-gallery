var e=`import type { Network } from './data';

export const toNumber = (ip: string): number | undefined => {
  const parts = ip.split('.');
  if (parts.length !== 4 || !parts.every((part) => /^\\d{1,3}$/.test(part) && Number(part) < 256))
    return undefined;
  return parts.reduce((all, part) => all * 256 + Number(part), 0);
};

const toAddress = (value: number): string =>
  [24, 16, 8, 0].map((shift) => Math.floor(value / 2 ** shift) % 256).join('.');

export const subnetOf = (gateway: string | undefined, prefix: string | undefined) => {
  const address = toNumber(gateway ?? '');
  if (address === undefined) return undefined;
  const size = 2 ** (32 - Number(prefix ?? 24));
  const first = Math.floor(address / size) * size;
  return { address, size, first, last: first + size - 1 };
};

export const cidr = (gateway: string, prefix: string): string => {
  const subnet = subnetOf(gateway, prefix);
  return subnet ? \`\${toAddress(subnet.first)}/\${prefix}\` : 'Invalid subnet';
};

export const rangeOf = (gateway: string, prefix: string) => {
  const subnet = subnetOf(gateway, prefix);
  if (!subnet) return undefined;
  return { start: toAddress(subnet.first + 6), stop: toAddress(subnet.last - 1) };
};

const isPrivate = (address: number): boolean =>
  [
    [0x0a000000, 0x0affffff],
    [0xac100000, 0xac1fffff],
    [0xc0a80000, 0xc0a8ffff],
  ].some(([from = 0, to = 0]) => address >= from && address <= to);

export const gatewayIssue = (
  gateway: string,
  prefix: string | undefined,
  others: readonly Network[],
): string | undefined => {
  const subnet = subnetOf(gateway, prefix);
  if (!subnet) return 'Enter an IPv4 address, such as 10.0.50.1.';
  if (!isPrivate(subnet.address)) return 'Use a private address: 10.x, 172.16–31.x or 192.168.x.';
  if (subnet.address === subnet.first || subnet.address === subnet.last)
    return 'This address is reserved. Use one inside the subnet.';
  const overlap = others.find((other) => {
    const used = subnetOf(other.gateway, other.prefix);
    return used !== undefined && subnet.first <= used.last && used.first <= subnet.last;
  });
  return overlap
    ? \`Overlaps \${overlap.name} (\${cidr(overlap.gateway, overlap.prefix)}).\`
    : undefined;
};

export const addressIssue = (
  ip: string,
  gateway: string | undefined,
  prefix: string | undefined,
): string | undefined => {
  const address = toNumber(ip);
  const subnet = subnetOf(gateway, prefix);
  if (address === undefined) return 'Enter an IPv4 address.';
  if (!subnet) return undefined;
  return address > subnet.first && address < subnet.last
    ? undefined
    : \`Use an address in \${cidr(gateway ?? '', prefix ?? '24')}.\`;
};

export const leasesIn = (network: Pick<Network, 'dhcp' | 'start' | 'stop'>): number => {
  const start = toNumber(network.start);
  const stop = toNumber(network.stop);
  if (network.dhcp !== 'server' || start === undefined || stop === undefined) return 0;
  return Math.max(0, stop - start + 1);
};

export const nextNetwork = (all: readonly Network[]): Network => {
  let vlan = 50;
  while (all.some((network) => network.vlan === vlan || network.gateway === \`10.0.\${vlan}.1\`))
    vlan += 1;
  return {
    id: \`network-\${vlan}\`,
    name: \`Network \${vlan}\`,
    gateway: \`10.0.\${vlan}.1\`,
    prefix: '24',
    vlan,
    dhcp: 'server',
    auto: true,
    start: \`10.0.\${vlan}.6\`,
    stop: \`10.0.\${vlan}.254\`,
    relay: '',
    lease: '86400',
    isolated: false,
    internet: true,
  };
};
`;export{e as default};