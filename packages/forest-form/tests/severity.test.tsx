import NotiProvider from "@forest/ui/providers/NotiProvider";
import { FormProvider, useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";

import {
  formFieldClasses,
  FormSeverityProvider,
  FormTextField,
  useFormErrorNotifier,
  useFormSeverity,
} from "../src";
import { expectNoA11yViolations } from "./utils/axe";
import { renderWithProviders, screen, userEvent, within } from "./utils/render";

/** The radio form's values. */
interface Radio {
  /** The radio's name. */
  name: string;
  /** The radio's channel. */
  channel: string;
}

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
  const { setSeverity, clearSeverity } = useFormSeverity();
  /** Lists the errors and warnings. */
  const notify = useFormErrorNotifier({ control: methods.control });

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
  it("colours a field set from outside react-hook-form, and lists errors", async () => {
    /** The render result. */
    const { baseElement, container } = renderWithProviders(
      <NotiProvider>
        <FormSeverityProvider>
          <RadioForm />
        </FormSeverityProvider>
      </NotiProvider>
    );

    await userEvent.type(
      screen.getByRole("textbox", { name: "Channel" }),
      "13"
    );
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    /** The errors' notification. */
    const errors = (await screen.findByText("1 field has an error"))
      .parentElement!;
    await userEvent.click(
      within(errors).getByRole("button", { name: "Name: Enter a name" })
    );
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
    await expectNoA11yViolations(baseElement);

    await userEvent.type(screen.getByRole("textbox", { name: "Name" }), "R1");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(
      screen.getByRole("textbox", { name: "Channel" })
    ).toHaveAccessibleDescription("Not allowed in the US");
    expect(container.querySelector("#channel")).toHaveClass(
      formFieldClasses.severityWarning
    );
  });
});
