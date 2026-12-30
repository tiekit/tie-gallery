var e=`export interface Network {
  readonly id: string;
  readonly name: string;
  readonly gateway: string;
  readonly prefix: string;
  readonly vlan: number;
  readonly dhcp: string;
  readonly auto: boolean;
  readonly start: string;
  readonly stop: string;
  readonly relay: string;
  readonly lease: string;
  readonly isolated: boolean;
  readonly internet: boolean;
}

const base = {
  prefix: '24',
  dhcp: 'server',
  auto: true,
  relay: '',
  lease: '86400',
  isolated: false,
  internet: true,
};

export const NETWORKS: readonly Network[] = [
  {
    ...base,
    id: 'default',
    name: 'Default',
    gateway: '192.168.1.1',
    vlan: 1,
    start: '192.168.1.6',
    stop: '192.168.1.254',
  },
  {
    ...base,
    id: 'staff',
    name: 'Staff',
    gateway: '10.0.20.1',
    vlan: 20,
    start: '10.0.20.6',
    stop: '10.0.20.254',
  },
  {
    ...base,
    id: 'guest',
    name: 'Guest',
    gateway: '10.0.30.1',
    vlan: 30,
    start: '10.0.30.6',
    stop: '10.0.30.254',
    lease: '3600',
    isolated: true,
  },
  {
    ...base,
    id: 'cameras',
    name: 'Cameras',
    gateway: '10.0.40.1',
    prefix: '26',
    vlan: 40,
    start: '10.0.40.6',
    stop: '10.0.40.62',
    isolated: true,
    internet: false,
  },
];

export const PREFIXES = ['20', '22', '23', '24', '25', '26', '27', '28'].map((value) => ({
  value,
  label: \`/\${value}\`,
}));

export const DHCP = [
  { value: 'server', label: 'Server' },
  { value: 'relay', label: 'Relay' },
  { value: 'none', label: 'None' },
];

export const LEASES = [
  { value: '3600', label: '1 hour' },
  { value: '86400', label: '1 day' },
  { value: '604800', label: '1 week' },
];
`;export{e as default};