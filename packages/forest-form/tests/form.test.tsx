import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

import { FormCheckbox, FormSelect, FormSwitch, FormTextField } from "../src";
import { expectNoA11yViolations } from "./utils/axe";
import { renderWithProviders, screen, userEvent } from "./utils/render";

/** The settings form's values. */
interface Settings {
  /** The device's name. */
  hostname: string;
  /** How the device connects. */
  mode: number;
  /** Whether the radio is on. */
  enabled: boolean;
  /** Whether the terms are accepted. */
  accepted: boolean;
}

/**
 * A settings form built from the `Form*` fields.
 *
 * @param props - The component props.
 * @param props.onSave - Called with the values when the form is valid.
 * @returns The form.
 */
function SettingsForm({ onSave }: { onSave: (values: Settings) => void }) {
  /** The form. */
  const { control, handleSubmit } = useForm<Settings>({
    defaultValues: { hostname: "", mode: 1, enabled: false, accepted: false },
  });
  return (
    <form aria-label="Settings" onSubmit={handleSubmit(onSave)}>
      <FormTextField
        control={control}
        info={null}
        label="Hostname"
        name="hostname"
        rules={{ required: "Enter a hostname" }}
      />
      <FormSelect
        control={control}
        info={null}
        label="Mode"
        name="mode"
        options={[
          { label: "Automatic", value: 1 },
          { label: "Manual", value: 2 },
        ]}
      />
      <FormSwitch
        control={control}
        info={null}
        label="Enabled"
        name="enabled"
      />
      <FormCheckbox
        control={control}
        info={null}
        label="Accept the terms"
        name="accepted"
        rules={{ required: "Accept the terms to save" }}
      />
      <button type="submit">Save</button>
    </form>
  );
}

describe("a form of Form* fields", () => {
  it("shows each field's error, then saves the values", async () => {
    /** Records the saved values. */
    const onSave = vi.fn();
    /** The render result. */
    const { container } = renderWithProviders(<SettingsForm onSave={onSave} />);

    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(onSave).not.toHaveBeenCalled();
    expect(
      screen.getByRole("textbox", { name: "Hostname" })
    ).toHaveAccessibleDescription("Error Enter a hostname");
    expect(
      screen.getByRole("checkbox", { name: "Accept the terms" })
    ).toHaveAccessibleDescription("Error Accept the terms to save");
    expect(screen.getByRole("textbox", { name: "Hostname" })).toHaveFocus();
    await expectNoA11yViolations(container);

    await userEvent.type(
      screen.getByRole("textbox", { name: "Hostname" }),
      "forest"
    );
    await userEvent.click(screen.getByRole("combobox", { name: "Mode" }));
    await userEvent.click(screen.getByRole("option", { name: "Manual" }));
    await userEvent.click(screen.getByRole("switch", { name: "Enabled" }));
    await userEvent.click(
      screen.getByRole("checkbox", { name: "Accept the terms" })
    );
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(onSave).toHaveBeenCalledWith(
      { hostname: "forest", mode: 2, enabled: true, accepted: true },
      expect.anything()
    );
    expect(screen.queryByText("Enter a hostname")).not.toBeInTheDocument();
  });
});
