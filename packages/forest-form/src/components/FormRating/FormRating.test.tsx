import { createTheme } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderForm } from "../../../tests/utils/form";
import {
  act,
  fireEvent,
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import FormRating from "./FormRating";
import formRatingClasses, {
  formRatingName,
  getFormRatingUtilityClass,
} from "./formRatingClasses";

/** The form's values. */
interface Values {
  /** The signal's rating. */
  signal: number | null;
}

describe("FormRating", () => {
  it("names the group of stars and binds the rating", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** Records the blurs. */
    const onBlur = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormRating
          control={control}
          helperText="How clear the signal was"
          info="5 is a clear signal."
          label="Signal"
          name="signal"
          onBlur={onBlur}
          onChange={onChange}
        />
      ),
      { defaultValues: { signal: null } }
    );
    /** The group of stars. */
    const group = screen.getByRole("radiogroup", { name: "Signal" });

    fireEvent.click(screen.getByRole("radio", { name: "3 Stars" }));
    screen.getByRole("radio", { name: "3 Stars" }).focus();
    await userEvent.tab();

    expect(form().getValues("signal")).toBe(3);
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), 3);
    expect(onBlur).toHaveBeenCalled();
    expect(group).toHaveAccessibleDescription("How clear the signal was");
    expect(container.querySelector("#signal")).toHaveClass(
      formRatingClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("shows a validation error and focuses the checked radio", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormRating
          control={control}
          info={null}
          label="Signal"
          name="signal"
          rules={{ required: "Rate the signal" }}
        />
      ),
      { defaultValues: { signal: null } }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("signal"));

    expect(screen.getByRole("radiogroup", { name: "Signal" })).toBeInvalid();
    expect(
      screen.getByRole("radiogroup", { name: "Signal" })
    ).toHaveAccessibleDescription("Error Rate the signal");
    await waitFor(() =>
      expect(screen.getByRole("radio", { name: "Empty" })).toHaveFocus()
    );
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result. */
    const { container } = renderWithProviders(
      <FormRating
        disableController
        hideInfo
        info={null}
        label="Signal"
        name="signal"
        onChange={onChange}
        value={2}
      />
    );

    expect(screen.getByRole("radio", { name: "2 Stars" })).toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: "4 Stars" }));

    expect(onChange).toHaveBeenCalledWith(expect.anything(), 4);
    await expectNoA11yViolations(container);
  });

  it("drops the group role when read-only", () => {
    renderWithProviders(
      <FormRating
        disableController
        info={null}
        label="Signal"
        name="signal"
        readOnly
        value={2}
      />
    );

    expect(screen.queryByRole("radiogroup")).not.toBeInTheDocument();
  });
  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormRating disableController info={null} label="Field" name="field" />,
      {
        theme: createTheme({
          components: {
            [formRatingName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormRatingUtilityClass("root")).toBe(formRatingClasses.root);
  });
});
