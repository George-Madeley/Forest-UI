# @forest/form

Forest Form: [react-hook-form](https://react-hook-form.com/) fields for `@forest/ui`. Each field binds itself, sits in
an `InfoLabel` with a helper text under it, and takes the colour of its severity: an error, a warning, a note or a
confirmation.

**Documentation:** <https://github.com/George-Madeley/Forest-UI>

## Install

Set up `@forest/ui` first ([Installation](https://github.com/George-Madeley/Forest-UI)); Form is
published to the same registry. Then install it with react-hook-form:

```bash
yarn add @forest/form react-hook-form
```

## Use

```tsx
import { FormSelect, FormSwitch, FormTextField } from "@forest/form";

<FormTextField control={control} info="Shown on the network" label="Hostname" name="hostname" />
<FormSelect control={control} info="How the device connects" label="Mode" name="mode" options={ModeLabels} />
<FormSwitch control={control} info={null} label="Enabled" name="enabled" />
```

`info` is required: pass `null` for a field with no info button.

## Components

Every field is built from the same parts, each wrapping the one below it:

```text
Form* fields: MUI inputs, enum fields and Forest UI field wrappers
└─ FormFieldController   FormController, or with disableController, FormField fed from props
   └─ FormController         react-hook-form's useController: binds the field, picks its error and severity
      └─ FormField       the layout, without react-hook-form
         ├─ InfoLabel    (@forest/ui) the label and the info button
         │  └─ <label>   names the input
         ├─ the input    e.g. MUI's TextField
         └─ FormHelperText  the message under the input
```

| Component             | Use it for                                                                                      | Differs from                                                                                                    |
| --------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `Form*` fields        | Most forms: one component per field.                                                            | The MUI input they wrap: label beside it, helper text under it, `severity` instead of `color`, `info` required. |
| `FormController`      | An input with no `Form*` field, such as an `@forest/ui` field: you render it, it adds the rest. | react-hook-form's `Controller`: renders the layout, and gives `render` the ids, error and severity.             |
| `FormFieldController` | Building your own `Form*` field that also works without react-hook-form.                        | `FormController`: takes `disableController`.                                                                    |
| `FormField`           | The layout alone, e.g. around a field react-hook-form doesn't own.                              | `InfoLabel`: adds the `<label>`, the helper text and the severity colours.                                      |
| `FormHelperText`      | A message under any field, coloured by severity.                                                | MUI's `FormHelperText`: takes `severity` instead of `error`, and `contained` to indent it.                      |

A react-hook-form error makes the field's severity `error` and replaces its helper text with the error's message.
Severities beyond react-hook-form's errors live with the form's `control`, so its fields read them with no provider:
`useFormSeverity({ control })` sets them by field name (`setSeverity(name, severity, message)`, e.g. a server's
warnings), `defaultSeverities` sets some from the first render, and its `schemas` option checks the values against a Standard Schema (Zod, Valibot, ArkType) per severity
on every change. `useFormErrorNotifier({ control, fields })` returns an `onInvalid` for `handleSubmit` that shows a
notification per field (needs @forest/ui's `NotiProvider`). `fields` gives every field's label and page, checked by
TypeScript against the values of `control` (type one kept elsewhere with `FormFieldDefinitions<Values>`); each field
that renders is checked against it, with a warning, or an error under `strictFields` (settable in the theme under
`ForestFormController`). Pressing a notification takes the user to its field, on its page when the form spans pages.
`flattenFormErrors` lists react-hook-form's errors by field name.
`slotProps` passes props to the `InfoLabel`, the `<label>`, the `FormHelperText`, the reset button and the
`FormGutter` (`infoLabel`, `label`, `helperText`, `reset`, `gutter`), and on a `Form*` field, to the MUI input's own
slots too.

A link to `#` and a field's id (e.g. `#wifi_ssid`), or `revealField(id)`, scrolls to the field, focuses it and
highlights it. `showDirty` puts the field in a `FormGutter`, whose bar marks a changed value or an error, and shows a
button beside the info button that resets it alone (inside a `FormProvider`); `hideReset` and `gutterPosition` adjust
it. `FormGutter` also marks content of your own.

## Forest UI fields

`FormPasswordField`, `FormPhoneField`, `FormIpAddressField`, `FormMacAddressField`, `FormChipsField`, `FormOtpField`,
`FormWeekdayPicker` and `FormCoordinateField` bind Forest UI's fields the same way. `FormIpAddressField` and
`FormMacAddressField` turn the field's format check into a validation rule, so its message shows once. Import
`FormPasswordField` and `FormPhoneField` from their own paths (`@forest/form/components/FormPhoneField`): they need an
optional peer of `@forest/ui`, so they aren't in the barrel.

## MUI fields

`FormTextField`, `FormSelect`, `FormAutocomplete`, `FormSwitch`, `FormCheckbox`,
`FormCheckboxGroup`, `FormRadioGroup`, `FormToggleButtonGroup`, `FormSlider` and `FormRating` wrap MUI's inputs.
Fields with a choice take `options`: a labels collection from `getEnumLabel`, or a list of `{ value, label, disabled }`.

## Enum fields

`FormEnumSelect`, `FormEnumRadioGroup`, `FormEnumCheckboxGroup`, `FormEnumToggleButtonGroup`, `FormEnumAutocomplete`
and `FormEnumSlider` take an enum's `labels` from `getEnumLabel` (`@forest/ui/modules/labels`) and hold the enum's
values, typed. They offer every entry; `filter` keeps only some, e.g. `(detail) => !isUnspecified(detail)` to leave
out a protobuf enum's `UNSPECIFIED` entry.

```tsx
<FormEnumSelect
  control={control}
  info={null}
  label="Mode"
  labels={getEnumLabel(Mode)}
  name="mode"
/>
```

## Your own inputs

Bind any other input with `FormController`, or build a `Form*` field of your own on `FormFieldController`, with
`focusFirstInput`, `withValidate` and `mapFieldValue`, and the `render*` functions of the MUI fields. See
[Custom Inputs](https://github.com/George-Madeley/Forest-UI).

## Links

- [Changelog](https://github.com/George-Madeley/Forest-UI/blob/release/CHANGELOG.md)
- [Issues](https://github.com/George-Madeley/Forest-UI/issues)
