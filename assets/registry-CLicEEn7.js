var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, ManifestForm, config] = tieRegistry({
  fields: {
    group: async () => (await import('./fields')).Row,
    list: fieldKind('array', async () => (await import('./fields')).Ledger),
    count: fieldKind('number', async () => (await import('./fields')).Count),
    text: fieldKind('string', async () => (await import('./fields')).LotCode),
  },
  vendors: [zodVendor],
});
`;export{e as default};