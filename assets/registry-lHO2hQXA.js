var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, RelayForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    frame: async () => (await import('../shared/controls')).Frame,
    text: fieldKind('string', async () => (await import('../shared/controls')).Line),
    radio: fieldKind('string', async () => (await import('../shared/controls')).Choices),
    group: async () => (await import('./receiver')).Receiver,
  },
  vendors: [zodVendor],
});
`;export{e as default};