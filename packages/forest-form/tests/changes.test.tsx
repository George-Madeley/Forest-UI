import { createTheme } from "@mui/material/styles";
import { FormProvider, useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";

import { FormSwitch, FormTextField, revealField } from "../src";
import { expectNoA11yViolations } from "./utils/axe";
import { act, renderWithProviders, screen, userEvent } from "./utils/render";

/** The settings form's values. */
interface Settings {
  /** The Wi-Fi settings. */
  wifi: {
    /** The network's name. */
    ssid: string;
    /** Whether the radio is on. */
    enabled: boolean;
  };
}

/**
 * A settings form whose fields show their changes, from the theme.
 *
 * @returns The form.
 */
function SettingsForm() {
  /** The form. */
  const methods = useForm<Settings>({
    defaultValues: { wifi: { ssid: "home", enabled: true } },
  });
  return (
    <FormProvider {...methods}>
      <form aria-label="Settings">
        <FormTextField
          control={methods.control}
          info={null}
          label="SSID"
          name="wifi.ssid"
        />
        <FormSwitch
          control={methods.control}
          info={null}
          label="Enabled"
          name="wifi.enabled"
        />
      </form>
    </FormProvider>
  );
}

describe("a form's changed fields", () => {
  it("marks each changed field and resets it alone", async () => {
    /** The render result. */
    const { container } = renderWithProviders(<SettingsForm />, {
      theme: createTheme({
        components: { ForestFormField: { defaultProps: { showDirty: true } } },
      }),
    });

    await userEvent.type(screen.getByRole("textbox", { name: "SSID" }), "-5g");
    await userEvent.click(screen.getByRole("switch", { name: "Enabled" }));
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByRole("button", { name: "Reset SSID" }));

    expect(screen.getByRole("textbox", { name: "SSID" })).toHaveValue("home");
    expect(screen.getByRole("switch", { name: "Enabled" })).not.toBeChecked();
    expect(
      screen.getByRole("button", { name: "Reset Enabled" })
    ).toBeInTheDocument();
  });

  it("focuses the field a deep link names", () => {
    renderWithProviders(<SettingsForm />);

    act(() => revealField("wifi_enabled"));

    expect(screen.getByRole("switch", { name: "Enabled" })).toHaveFocus();
  });
});
