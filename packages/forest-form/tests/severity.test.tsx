import NotiProvider from "@forest/ui/providers/NotiProvider";
import { FormProvider, useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";

import {
  FormFieldDefinitions,
  formFieldClasses,
  FormSeveritySchemas,
  FormTextField,
  useFormErrorNotifier,
  useFormSeverity,
} from "../src";
import { expectNoA11yViolations } from "./utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "./utils/render";

/** The radio form's values. */
interface Radio {
  /** The radio's name. */
  name: string;
  /** The radio's channel. */
  channel: string;
}

/** The radio form's fields. */
const radioFields: FormFieldDefinitions<Radio> = {
  name: { label: "Name" },
  channel: { label: "Channel" },
};

/** Notes a name left as the default. */
const schemas: FormSeveritySchemas<Radio> = {
  info: {
    "~standard": {
      version: 1,
      vendor: "test",
      /** Notes the default name. */
      validate: (value) =>
        typeof value === "object" &&
        value &&
        "name" in value &&
        value.name === "radio"
          ? { issues: [{ message: "Still the default", path: ["name"] }] }
          : { value: {} },
    },
  },
};

/**
 * A radio form whose save marks a channel the region doesn't allow with a
 * warning, and lists its errors and warnings.
 *
 * @returns The form.
 */
function RadioForm() {
  /** The form. */
  const methods = useForm<Radio>({ defaultValues: { name: "", channel: "" } });
  /** Sets the fields' severities. */
  const { setSeverity, clearSeverity } = useFormSeverity({
    control: methods.control,
    defaultSeverities: {
      channel: { severity: "info", message: "Leave empty to pick one" },
    },
    schemas,
  });
  /** Lists the errors and warnings. */
  const notify = useFormErrorNotifier({
    control: methods.control,
    fields: radioFields,
  });

  return (
    <FormProvider {...methods}>
      <form
        aria-label="Radio"
        onSubmit={methods.handleSubmit((radio) => {
          clearSeverity();
          if (Number(radio.channel) > 11) {
            setSeverity("channel", "warning", "Not allowed in the US");
          }
        }, notify)}
      >
        <FormTextField
          control={methods.control}
          info={null}
          label="Name"
          name="name"
          rules={{ required: "Enter a name" }}
        />
        <FormTextField
          control={methods.control}
          info={null}
          label="Channel"
          name="channel"
        />
        <button type="submit">Save</button>
      </form>
    </FormProvider>
  );
}

describe("a form's severities and notifications", () => {
  it("colours fields set by hand and by a schema, and notifies errors", async () => {
    /** The render result. */
    const { baseElement, container } = renderWithProviders(
      <NotiProvider>
        <RadioForm />
      </NotiProvider>
    );
    expect(
      screen.getByRole("textbox", { name: "Channel" })
    ).toHaveAccessibleDescription("Note Leave empty to pick one");

    await userEvent.type(
      screen.getByRole("textbox", { name: "Channel" }),
      "13"
    );
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await userEvent.click(
      await screen.findByRole("button", { name: "Name: Enter a name" })
    );
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
    await expectNoA11yViolations(baseElement);

    await userEvent.type(
      screen.getByRole("textbox", { name: "Name" }),
      "radio"
    );
    await waitFor(() =>
      expect(
        screen.getByRole("textbox", { name: "Name" })
      ).toHaveAccessibleDescription("Note Still the default")
    );
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(
      screen.getByRole("textbox", { name: "Channel" })
    ).toHaveAccessibleDescription("Warning Not allowed in the US");
    expect(container.querySelector("#channel")).toHaveClass(
      formFieldClasses.severityWarning
    );
  });
});
