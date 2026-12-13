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
FormTextField, FormSelect, FormSwitch, FormCheckbox, and the Forest UI field wrappers
└─ FormFieldController   Controller, or with disableController, FormField fed from props
   └─ Controller         react-hook-form's useController: binds the field, picks its error and severity
      └─ FormField       the layout, without react-hook-form
         ├─ InfoLabel    (@forest/ui) the label and the info button
         │  └─ <label>   names the input
         ├─ the input    e.g. MUI's TextField
         └─ FormHelperText  the message under the input
```

| Component             | Use it for                                                                                      | Differs from                                                                                                    |
| --------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `Form*` fields        | Most forms: one component per field.                                                            | The MUI input they wrap: label beside it, helper text under it, `severity` instead of `color`, `info` required. |
| `Controller`          | An input with no `Form*` field, such as an `@forest/ui` field: you render it, it adds the rest. | react-hook-form's `Controller`: renders the layout, and gives `render` the ids, error and severity.             |
| `FormFieldController` | Building your own `Form*` field that also works without react-hook-form.                        | `Controller`: takes `disableController`.                                                                        |
| `FormField`           | The layout alone, e.g. around a field react-hook-form doesn't own.                              | `InfoLabel`: adds the `<label>`, the helper text and the severity colours.                                      |
| `FormHelperText`      | A message under any field, coloured by severity.                                                | MUI's `FormHelperText`: takes `severity` instead of `error`, and `contained` to indent it.                      |

A react-hook-form error makes the field's severity `error` and replaces its helper text with the error's message.
`slotProps` passes props to the `InfoLabel`, the `<label>` and the `FormHelperText` (`infoLabel`, `label`,
`helperText`), and on a `Form*` field, to the MUI input's own slots too.

## Forest UI fields

`FormPasswordField`, `FormPhoneField`, `FormIpAddressField`, `FormMacAddressField`, `FormChipsField`, `FormOtpField`,
`FormWeekdayPicker` and `FormCoordinateField` bind Forest UI's fields the same way. `FormIpAddressField` and
`FormMacAddressField` turn the field's format check into a validation rule, so its message shows once. Import
`FormPasswordField` and `FormPhoneField` from their own paths (`@forest/form/components/FormPhoneField`): they need an
optional peer of `@forest/ui`, so they aren't in the barrel.

## Links

- [Changelog](https://github.com/George-Madeley/Forest-UI/blob/release/CHANGELOG.md)
- [Issues](https://github.com/George-Madeley/Forest-UI/issues)
