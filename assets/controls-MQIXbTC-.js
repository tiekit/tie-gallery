var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
} from '@tiekit/form-solid';
import { defineField, type FieldOf, type WrapOf } from '@tiekit/form-solid/define-field';
import { choice, text, type ChoiceOption } from '@tiekit/form/primitives';

type Named = { readonly label?: string };

export const Frame = defineField((_f: WrapOf<object>) => (
  <FieldWrapper class="demo-field">
    <FieldLabel class="demo-label" />
    <FieldControl />
    <FieldError class="demo-error" />
  </FieldWrapper>
));

export const Line = defineField((f: FieldOf<string, Named>) => {
  const api = createPrimitive(text, f);
  return <input {...api.inputProps()} autocomplete="off" />;
});

export const Choices = defineField(
  (f: FieldOf<string, Named & { readonly options?: readonly ChoiceOption<string>[] }>) => {
    const api = createPrimitive(choice, f);
    return (
      <div {...api.listProps()} class="demo-choices">
        <For each={api.options()} keyed={false}>
          {(option) => (
            <label>
              <input {...api.radioProps(option().value)} />
              <span>{option().label}</span>
            </label>
          )}
        </For>
      </div>
    );
  },
);
`;export{e as default};