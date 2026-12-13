import { createTheme } from "@mui/material/styles";
import { FormProvider, useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";

import {
  formGutterClasses,
  FormRadioGroup,
  FormSwitch,
  FormTextField,
  revealField,
} from "../src";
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
    /** The radio's band. */
    band: string;
  };
}

/**
 * A settings form whose fields show their changes, from the theme.
 *
 * @param props - The SSID field's changed-state props.
 * @param props.hideReset - Leaves out the SSID's reset button.
 * @param props.gutterPosition - The side of the SSID's bar.
 * @param props.gutterClassName - A class for the SSID's gutter.
 * @returns The form.
 */
function SettingsForm({
  hideReset,
  gutterPosition,
  gutterClassName,
}: {
  /** Leaves out the SSID's reset button. */
  hideReset?: boolean;
  /** The side of the SSID's bar. */
  gutterPosition?: "left" | "right";
  /** A class for the SSID's gutter. */
  gutterClassName?: string;
}) {
  /** The form. */
  const methods = useForm<Settings>({
    defaultValues: { wifi: { ssid: "home", enabled: true, band: "5" } },
  });
  return (
    <FormProvider {...methods}>
      <form aria-label="Settings">
        <FormTextField
          control={methods.control}
          gutterPosition={gutterPosition}
          hideReset={hideReset}
          info={null}
          label="SSID"
          name="wifi.ssid"
          slotProps={{ gutter: { className: gutterClassName } }}
        />
        <FormSwitch
          control={methods.control}
          info={null}
          label="Enabled"
          name="wifi.enabled"
        />
        <FormRadioGroup
          control={methods.control}
          info={null}
          label="Band"
          name="wifi.band"
          options={[
            { label: "2.4 GHz", value: "2.4" },
            { label: "5 GHz", value: "5" },
          ]}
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

  it("moves focus to a group's selected option on reset", async () => {
    renderWithProviders(<SettingsForm />, {
      theme: createTheme({
        components: { ForestFormField: { defaultProps: { showDirty: true } } },
      }),
    });

    await userEvent.click(screen.getByRole("radio", { name: "2.4 GHz" }));
    await userEvent.click(screen.getByRole("button", { name: "Reset Band" }));

    expect(screen.getByRole("radio", { name: "5 GHz" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "5 GHz" })).toHaveFocus();
  });

  it("passes hideReset, gutterPosition and slotProps.gutter from a Form* field", async () => {
    renderWithProviders(
      <SettingsForm
        gutterClassName="ssid-gutter"
        gutterPosition="right"
        hideReset
      />,
      {
        theme: createTheme({
          components: {
            ForestFormField: { defaultProps: { showDirty: true } },
          },
        }),
      }
    );

    await userEvent.type(screen.getByRole("textbox", { name: "SSID" }), "-5g");

    expect(screen.queryByRole("button", { name: /Reset/ })).toBeNull();
    expect(
      document.querySelector(`#wifi_ssid .${formGutterClasses.root}`)
    ).toHaveClass(
      formGutterClasses.active,
      formGutterClasses.positionRight,
      "ssid-gutter"
    );
  });

  it("focuses the field a deep link names", () => {
    renderWithProviders(<SettingsForm />);

    act(() => revealField("wifi_enabled"));

    expect(screen.getByRole("switch", { name: "Enabled" })).toHaveFocus();
  });
});
