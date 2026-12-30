var e=`import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields } from '@tiekit/kit-solid/fields';

export const [tie, WireTransferForm, config] = tieRegistry({
  fields,
  wrap: 'frame',
  vendors: [zodVendor],
});
`;export{e as default};