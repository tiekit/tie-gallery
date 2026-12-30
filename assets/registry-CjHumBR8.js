var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const fields = {
  frame: async () => (await import('./fields')).Frame,
  group: async () => (await import('./fields')).Row,
  list: fieldKind('array', async () => (await import('./fields')).Statements),
  guests: fieldKind('array', async () => (await import('./fields')).Guests),
  text: fieldKind('string', async () => (await import('./fields')).GuestName),
  select: fieldKind('string', async () => (await import('./fields')).Select),
  accuse: fieldKind('string', async () => (await import('./fields')).Accuse),
};

export const [tie, RedStringForm, config] = tieRegistry({
  fields,
  wrap: 'frame',
  vendors: [zodVendor],
  showErrors: 'always',
});
`;export{e as default};