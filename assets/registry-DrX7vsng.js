var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, SpliceForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    frame: async () => (await import('../shared/controls')).Frame,
    text: fieldKind('string', async () => (await import('../shared/controls')).Line),
    trim: fieldKind({ kind: 'number', pair: true }, async () => (await import('./strip')).Strip),
  },
  vendors: [zodVendor],
});
`;export{e as default};