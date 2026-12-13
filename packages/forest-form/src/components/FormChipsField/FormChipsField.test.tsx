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
import FormChipsField from "./FormChipsField";
import formChipsFieldClasses, {
  formChipsFieldName,
  getFormChipsFieldUtilityClass,
} from "./formChipsFieldClasses";

/** The form's values. */
interface Values {
  /** The device's tags. */
  tags: string[];
}

describe("FormChipsField", () => {
  it("binds the entries with a helper text", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormChipsField
          control={control}
          helperText="Press Enter after each tag"
          info="Group devices by tag."
          label="Tags"
          name="tags"
          onChange={onChange}
        />
      ),
      { defaultValues: { tags: [] } }
    );
    /** The input. */
    const input = screen.getByRole("combobox", { name: "Tags" });

    await userEvent.type(input, "roof{Enter}");

    expect(form().getValues("tags")).toEqual(["roof"]);
    await userEvent.tab();
    expect(form().getFieldState("tags").isTouched).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), ["roof"]);
    expect(input).toHaveAccessibleDescription("Press Enter after each tag");
    expect(container.querySelector("#tags")).toHaveClass(
      formChipsFieldClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("shows a validation error once and focuses from setFocus", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormChipsField
          control={control}
          info={null}
          label="Tags"
          name="tags"
          rules={{
            /** Fails with "Add a tag" for the value it rejects. */
            validate: (tags) => tags.length > 0 || "Add a tag",
          }}
        />
      ),
      { defaultValues: { tags: [] } }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("tags"));
    /** The input. */
    const input = screen.getByRole("combobox", { name: "Tags" });

    expect(screen.getAllByText("Add a tag")).toHaveLength(1);
    expect(input).toHaveAttribute("aria-invalid", "true");
    await waitFor(() => expect(input).toHaveFocus());
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormChipsField
        disableController
        info={null}
        label="Tags"
        name="tags"
        onChange={onChange}
        value={["roof"]}
      />
    );

    expect(screen.getByText("roof")).toBeInTheDocument();
    await userEvent.type(
      screen.getByRole("combobox", { name: "Tags" }),
      "mast{Enter}"
    );
    expect(onChange).toHaveBeenCalledWith(expect.anything(), ["roof", "mast"]);
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormChipsField disableController info={null} label="Tags" name="tags" />,
      {
        theme: createTheme({
          components: {
            [formChipsFieldName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormChipsFieldUtilityClass("root")).toBe(
      formChipsFieldClasses.root
    );
  });
});
