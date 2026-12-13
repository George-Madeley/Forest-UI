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
import FormOtpField from "./FormOtpField";
import formOtpFieldClasses, {
  formOtpFieldName,
  getFormOtpFieldUtilityClass,
} from "./formOtpFieldClasses";

/** The form's values. */
interface Values {
  /** The one-time code. */
  code: string;
}

describe("FormOtpField", () => {
  it("names the group of boxes and binds the code", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormOtpField
          control={control}
          helperText="Sent to your phone"
          info="Valid for five minutes."
          label="Code"
          length={4}
          name="code"
          onChange={onChange}
        />
      ),
      { defaultValues: { code: "" } }
    );
    /** The group of boxes. */
    const group = screen.getByRole("group", { name: "Code" });

    await userEvent.type(
      screen.getByRole("textbox", { name: "Character 1 of 4" }),
      "1234"
    );

    expect(form().getValues("code")).toBe("1234");
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), "1234");
    expect(group).toHaveAccessibleDescription("Sent to your phone");
    expect(container.querySelector("#code")).toHaveClass(
      formOtpFieldClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("shows a validation error and focuses the first box", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormOtpField
          control={control}
          info={null}
          label="Code"
          length={4}
          name="code"
          rules={{ minLength: { value: 4, message: "Enter all 4 digits" } }}
        />
      ),
      { defaultValues: { code: "12" } }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("code"));

    expect(screen.getAllByText("Enter all 4 digits")).toHaveLength(1);
    await waitFor(() =>
      expect(
        screen.getByRole("textbox", { name: "Character 1 of 4" })
      ).toHaveFocus()
    );
    await expectNoA11yViolations(container);
  });

  it("shows its own label with disableLabel", async () => {
    /** The render result. */
    const { container } = renderForm<Values>(
      (control) => (
        <FormOtpField
          control={control}
          disableLabel
          info={null}
          label="Code"
          name="code"
        />
      ),
      { defaultValues: { code: "" } }
    );

    expect(screen.getByRole("group", { name: "Code" })).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormOtpField
        disableController
        info={null}
        label="Code"
        length={4}
        name="code"
        onChange={onChange}
        value=""
      />
    );

    await userEvent.type(
      screen.getByRole("textbox", { name: "Character 1 of 4" }),
      "7"
    );

    expect(onChange).toHaveBeenCalledWith(expect.anything(), "7");
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormOtpField disableController info={null} label="Code" name="code" />,
      {
        theme: createTheme({
          components: {
            [formOtpFieldName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormOtpFieldUtilityClass("root")).toBe(formOtpFieldClasses.root);
  });
});
