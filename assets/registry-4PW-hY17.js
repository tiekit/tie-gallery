var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields } from '@tiekit/kit-solid/fields';

export const [tie, DeployForm, config] = tieRegistry({
  fields: {
    ...fields,
    group: async () => (await import('./fields')).Row,
    variables: fieldKind('array', async () => (await import('./fields')).Variables),
  },
  wrap: 'frame',
  vendors: [zodVendor],
});
`;export{e as default};