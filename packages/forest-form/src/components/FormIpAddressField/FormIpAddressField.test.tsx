import { createTheme } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderForm } from "../../../tests/utils/form";
import {
  act,
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import FormIpAddressField from "./FormIpAddressField";
import formIpAddressFieldClasses, {
  formIpAddressFieldName,
  getFormIpAddressFieldUtilityClass,
} from "./formIpAddressFieldClasses";

/** The form's values. */
interface Values {
  /** The gateway's address. */
  gateway: string;
}

describe("FormIpAddressField", () => {
  it("binds the field with a helper text", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormIpAddressField
          control={control}
          helperText="The router's address"
          info="Where traffic leaves the network."
          label="Gateway"
          name="gateway"
          onChange={onChange}
        />
      ),
      { defaultValues: { gateway: "" } }
    );
    /** The input. */
    const input = screen.getByRole("textbox", { name: "Gateway" });

    await userEvent.type(input, "10.0.0.1");

    expect(form().getValues("gateway")).toBe("10.0.0.1");
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), "10.0.0.1");
    expect(input).toHaveAccessibleDescription("The router's address");
    expect(container.querySelector("#gateway")).toHaveClass(
      formIpAddressFieldClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("validates the address once, with the field's message", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormIpAddressField
          control={control}
          info={null}
          label="Gateway"
          name="gateway"
          rules={{
            /** Fails with "10.0.0.0" for the value it rejects. */
            validate: (value) => value !== "10.0.0.0" || "Reserved",
          }}
        />
      ),
      { defaultValues: { gateway: "10.0" } }
    );
    /** The input. */
    const input = screen.getByRole("textbox", { name: "Gateway" });

    await userEvent.click(input);
    await userEvent.tab();
    await act(() => form().trigger());
    act(() => form().setFocus("gateway"));

    expect(screen.getAllByText("Enter a valid IPv4 address")).toHaveLength(1);
    expect(input).toHaveAttribute("aria-invalid", "true");
    await waitFor(() => expect(input).toHaveFocus());
    await expectNoA11yViolations(container);

    act(() => form().setValue("gateway", "10.0.0.0"));
    await act(() => form().trigger());

    expect(input).toHaveAccessibleDescription("Error Reserved");
  });

  it("checks CIDR blocks with allowCidr", async () => {
    /** The render result and the form. */
    const { form } = renderForm<Values>(
      (control) => (
        <FormIpAddressField
          allowCidr
          control={control}
          info={null}
          label="Subnet"
          name="gateway"
        />
      ),
      { defaultValues: { gateway: "10.0.0.1" } }
    );

    await act(() => form().trigger());

    expect(
      screen.getByText(
        "Enter a valid IPv4 address and prefix, e.g. 192.168.0.0/24"
      )
    ).toBeInTheDocument();
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormIpAddressField
        disableController
        info={null}
        label="Gateway"
        name="gateway"
        onChange={onChange}
        value=""
      />
    );

    await userEvent.type(screen.getByRole("textbox", { name: "Gateway" }), "1");

    expect(onChange).toHaveBeenCalledWith(expect.anything(), "1");
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormIpAddressField
        disableController
        info={null}
        label="Gateway"
        name="gateway"
      />,
      {
        theme: createTheme({
          components: {
            [formIpAddressFieldName]: {
              defaultProps: { helperText: "Themed" },
            },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormIpAddressFieldUtilityClass("root")).toBe(
      formIpAddressFieldClasses.root
    );
  });
});
