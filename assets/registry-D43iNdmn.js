var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, RosterForm, rosterConfig] = tieRegistry({
  fields: {
    rota: fieldKind(
      { kind: 'array', item: 'string' },
      async () => (await import('./matrix')).ShiftMatrix,
    ),
  },
  vendors: [zodVendor],
});
`;export{e as default};