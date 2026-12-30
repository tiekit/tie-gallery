var e=`export interface Variable {
  readonly name: string;
  readonly value: string;
  readonly scope: string;
}

export const PRESETS = [
  { value: 'vite', label: 'Vite', build: 'vite build', output: 'dist' },
  { value: 'next', label: 'Next.js', build: 'next build', output: '.next' },
  { value: 'astro', label: 'Astro', build: 'astro build', output: 'dist' },
  { value: 'other', label: 'Other', build: 'npm run build', output: 'public' },
];

export const REGIONS = [
  { value: 'fra1', label: 'Frankfurt (fra1)' },
  { value: 'iad1', label: 'Washington, D.C. (iad1)' },
  { value: 'sfo1', label: 'San Francisco (sfo1)' },
  { value: 'sin1', label: 'Singapore (sin1)' },
];

export const SCOPES = [
  { value: 'all', label: 'All' },
  { value: 'production', label: 'Production' },
  { value: 'preview', label: 'Preview' },
];

export const TAKEN: readonly string[] = ['storefront', 'docs', 'admin'];
`;export{e as default};