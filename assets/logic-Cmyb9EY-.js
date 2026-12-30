var e=`import { PRESETS, TAKEN, type Variable } from './data';

export const presetOf = (id: string | undefined) => PRESETS.find((preset) => preset.value === id);

export const parseEnv = (text: string): Variable[] =>
  text.split(/\\r?\\n/).flatMap((line) => {
    const match = /^\\s*(?:export\\s+)?([A-Za-z_]\\w*)\\s*=\\s*(.*?)\\s*$/.exec(line);
    if (!match) return [];
    const [, name = '', raw = ''] = match;
    const quoted = /^(["'])(.*)\\1$/.exec(raw);
    return [{ name, value: quoted?.[2] ?? raw, scope: 'all' }];
  });

export const nameIssue = (
  rows: readonly { readonly name: string; readonly scope: string }[],
  row: { readonly name: string; readonly scope: string } | undefined,
): string | undefined => {
  if (row === undefined) return undefined;
  if (!/^[A-Za-z_]\\w*$/.test(row.name)) return 'Use letters, digits and underscores.';
  const clashes = rows.filter(
    (other) =>
      other.name === row.name &&
      (other.scope === row.scope || other.scope === 'all' || row.scope === 'all'),
  );
  return clashes.length > 1 ? \`\${row.name} is already set for this environment.\` : undefined;
};

export const isTaken = (name: string, signal: AbortSignal): Promise<boolean> =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve(TAKEN.includes(name)), 300);
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
`;export{e as default};