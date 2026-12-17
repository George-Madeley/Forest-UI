---
name: forest-form
description: How to use Forest Form (@forest/form), react-hook-form fields built on @forest/ui. Use for any form in a project that depends on @forest/form, even in files that don't import it yet; when writing, reviewing or debugging code that imports @forest/form; or when the user builds a form with react-hook-form, FormController, InfoLabel and FormHelperText.
---

# Forest Form (`@forest/form`)

react-hook-form fields for @forest/ui: each binds itself, sits in an `InfoLabel` with a helper text under it, and takes
the colour of its severity. It comes the same way as @forest/ui: from the same forest-ui submodule, through the `@forest/form`
alias, or as the `@forest/form` npm package. Everything in the forest-ui skill applies here too.

## Reference

Look up @forest/form before writing code with it:

- [references/index.md](references/index.md) names every guide and module by category. Each category links to its
  own index (`references/index/guides/<category>.md` or `references/index/api/<category>.md`) with a one-line
  summary of each, and each module's exports. Read only the categories the task needs.
- `references/api/<category>/<module>.md` (e.g. `api/components/FormTextField.md`) has each export's import line,
  description, props, signatures and CSS classes.

In a submodule the reference is generated, not committed. If `references/index.md` doesn't exist, tell the user to
run `/forest-ui:init`, and until then read the TSDoc in the submodule's source instead. The npm package ships it.

## Rules

- Never edit the forest-ui submodule or the installed `@forest` packages. Changes belong upstream in the forest-ui repo.
- Peer: `react-hook-form` 7.55 or later.
- Don't wire react-hook-form's `Controller`, `InfoLabel`, the input and `FormHelperText` by hand. Use a `Form*` field:
  `FormTextField`, `FormSelect`, `FormAutocomplete`, `FormSwitch`, `FormCheckbox`,
  `FormCheckboxGroup`, `FormRadioGroup`, `FormToggleButtonGroup`, `FormSlider` or `FormRating`.
- For any other input use `FormController` from `@forest/form`, whose `render` gets `field`, `ids`, `describedBy`, `error`,
  `severity`, `disabled` and `helperText`. Put `ids.inputId` and `describedBy` (as `aria-describedby`) on the input,
  pass `error` on, and `field.ref` to the input element. Don't spread `field` onto @forest/ui fields: their `onChange`
  is `(event, value)`, so pass `value={field.value}` and `onChange={(_, value) => field.onChange(value)}`. For a field reused across forms, build it on
  `FormFieldController` (supports `disableController`) with a styled `FormField` as `slots.root`, `useThemeProps`,
  classes and overrides, as the docs' Custom Inputs guide shows.
- `info` is required on every field and on `FormController`; pass `info={null}` only where there is no info to give, e.g.
  with `hideInfo`.
- Pass props to the field's parts through `slotProps`: `infoLabel` (`InfoLabel`, e.g. `variant`, `size`), `label`
  (the `<label>`) and `helperText` (`FormHelperText`). On a `Form*` field the same `slotProps` takes the MUI input's
  slots too, and on `FormSwitch`/`FormCheckbox` `formControlLabel`. `labelAlign="start"` tops the label for tall
  fields such as multiline text.
- For @forest/ui fields use the wrappers: `FormPasswordField`, `FormPhoneField`, `FormIpAddressField`,
  `FormMacAddressField`, `FormChipsField`, `FormOtpField`, `FormWeekdayPicker`, `FormCoordinateField`. Import
  `FormPasswordField` and `FormPhoneField` by path (`@forest/form/components/FormPhoneField`), never from the barrel.
  They need @forest/ui's optional peers `zxcvbn` (`FormPasswordField`) and `react-international-phone`
  (`FormPhoneField`). The IP and MAC wrappers already validate the format; add `required` for empty values. For a group input without a
  wrapper, use `FormController` with `group`, `aria-labelledby={ids.labelId}` and `ref={focusFirstInput(field.ref)}`.
- When `FormController` renders an @forest/ui field that shows its own validation message (e.g. `IpAddressField`), pass
  `helperText={false}` to the field so only one message shows.
- Severity (`error`, `warning`, `info`, `success`) colours the field, its label and its helper text. react-hook-form
  errors set `error` themselves; pass `severity` for the others.
- For severities decided outside the form's values (server warnings, non-blocking errors), call
  `useFormSeverity({ control }).setSeverity(name, severity, message)` / `clearSeverity(name?)`; no provider is
  needed, as severities live with the form's `control` (outside React: `getFormSeverityStore(control)`). For severities known at first render, pass
  `defaultSeverities: { name: { severity, message } }` rather than calling `setSeverity` in an effect. Don't keep
  severity state per field by hand. For warnings, notes or confirmations derived from the values, pass
  `schemas: { warning, info, success }` with Standard Schema objects (Zod 3.24+, Valibot, ArkType), defined outside
  the component; blocking errors stay in react-hook-form's `resolver`. Precedence: react-hook-form error, then the
  most severe of `setSeverity`'s and the schemas', then the `severity` prop. A `setSeverity` `error` doesn't block
  `handleSubmit`; use `setError` for that. Custom inputs read theirs with `useFieldSeverity(name, control)`.
- To tell the user what failed on submit, pass `useFormErrorNotifier({ control, fields })` to `handleSubmit` as
  `onInvalid` (needs @forest/ui's `NotiProvider`), or call it with no arguments to notify the form's current errors and
  severities. It notifies `severities` (default `["error", "warning"]`), and closes its notifications once a submit
  succeeds. `fields` defines every field once, inline, checked against the values
  of `control`: `{ "wifi.ssid": { label, route? }, "users.*.name": { ... } }` (array items as `*`; list object-valued
  fields such as coordinates in `objectFields`; type shared definitions with `FormFieldDefinitions<Values, Objects>`
  from `@forest/form/utils/formFields`). Inside a `FormProvider` without `control`, pass the values type:
  `useFormErrorNotifier<Values>({ fields })`. It shows one notification per field, named by the definition's label;
  each is an action area that reveals the field, navigating to its `route` through @forest/ui's router when on another
  page. A field rendered without a definition, or whose `label` or page differs from it, logs a warning, or throws with
  `strictFields` (set it for all fields in the theme under `ForestFormController.defaultProps`). `notiOptions` takes options
  or `(severity) => options` (default: the `NotiProvider`'s, which auto-hide, but a notification with `renderAction` buttons stays until
  closed unless the options set `autoHideDuration`); `renderMessage` (which also names the
  action area) and `renderAction` (extra buttons) customise a notification. Raise the `NotiProvider`'s `maxSnack` when
  many fields may fail, as the extras close. `flattenFormErrors` (`@forest/form/utils/errors`) lists react-hook-form's
  errors by dotted name.
- `FormSelect`, `FormRadioGroup`, `FormCheckboxGroup` and `FormToggleButtonGroup` take `options`: a labels
  collection from a label factory's `getEnumLabel` (`createLabelFactory`, the default export of
  `@forest/ui/modules/labels`) or a list of `{ value, label, disabled }` (`FormOption`).
- For an enum, prefer the `FormEnum*` fields: `FormEnumSelect`, `FormEnumRadioGroup`, `FormEnumCheckboxGroup`,
  `FormEnumToggleButtonGroup`, `FormEnumAutocomplete`, `FormEnumSlider`. They take `labels` (from the factory's `getEnumLabel`),
  hold the enum's values, and offer every entry, `UNSPECIFIED` included; pass
  `filter={(detail) => !isUnspecified(detail)}` (`@forest/form/utils/options`) to leave it out. `FormEnumToggleButtonGroup` and `FormEnumSlider` always hold a value: their `name` must be a field typed as the enum's value (not `| null`), with a default in `useForm`.
- Helpers from `@forest/form/components/FormController`: `focusFirstInput` (group focus), `withValidate` (a built-in check
  before the field's own `validate`) and `mapFieldValue` (convert the value for an input, e.g. with `renderSlider`).
  `FormTextField`, `FormAutocomplete`, `FormCheckboxGroup`, `FormRadioGroup`, `FormToggleButtonGroup`, `FormSlider`
  and `FormRating` export their `render*` function for reuse.
- `disableController` uses a field without react-hook-form (pass `value`/`checked` and `onChange`);
  `hideInfo` leaves out the `InfoLabel` and shows `label` on the input itself.
- A field's root id is its `name` with `.` replaced by `_`; give fields an `id` when two forms on a page share names.
- Deep links: `#<id>` in the URL, on load or on `hashchange`, scrolls to the field, focuses its input and highlights
  it. Routers that navigate with `pushState` (e.g. Next's `Link`) fire no `hashchange`: call `revealField(id)`
  (`@forest/form/components/FormField`) instead, e.g. from a list of errors. `disableDeepLink` turns it off per field.
- `showDirty` wraps the field in a `FormGutter` (bar on `gutterPosition` `"left"`/`"right"`, shown while dirty or in
  error, in the severity colour) and shows a reset button beside the info button (InfoLabel `actions`; `resetField`,
  then focus); `hideReset` keeps only the bar. The reset needs the form's `FormProvider`. Use `FormGutter` (`active`,
  `severity`, `position`) to mark custom content the same way. Set it for every field with `ForestFormField`'s theme `defaultProps`. Name the button in another
  language with `slotProps.reset["aria-label"]`.

## Theme

Type Form's theme entries with `import type {} from "@forest/form/themeCssVarsAugmentation";` in the file that creates
the theme, or one component at a time, e.g.
`import type {} from "@forest/form/components/FormTextField/formTextFieldOverrides";`.
