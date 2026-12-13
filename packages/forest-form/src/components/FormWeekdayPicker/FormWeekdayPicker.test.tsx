import type { Weekday } from "@forest/ui/components/WeekdayPicker";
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
import FormWeekdayPicker from "./FormWeekdayPicker";
import formWeekdayPickerClasses, {
  formWeekdayPickerName,
  getFormWeekdayPickerUtilityClass,
} from "./formWeekdayPickerClasses";

/** The form's values. */
interface Values {
  /** The days the schedule runs. */
  days: Weekday[];
}

describe("FormWeekdayPicker", () => {
  it("names the group of days and binds them", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormWeekdayPicker
          control={control}
          helperText="The schedule runs on these days"
          info="Days follow the device's time zone."
          label="Days"
          name="days"
          onChange={onChange}
        />
      ),
      { defaultValues: { days: [] } }
    );
    /** The group of days. */
    const group = screen.getByRole("group", { name: "Days" });

    await userEvent.click(screen.getByRole("button", { name: "Monday" }));

    expect(form().getValues("days")).toEqual(["monday"]);
    await userEvent.tab();
    expect(form().getFieldState("days").isTouched).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), ["monday"]);
    expect(group).toHaveAccessibleDescription(
      "The schedule runs on these days"
    );
    expect(container.querySelector("#days")).toHaveClass(
      formWeekdayPickerClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("shows a validation error and focuses the first day", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormWeekdayPicker
          control={control}
          info={null}
          label="Days"
          name="days"
          rules={{
            /** Fails with "Pick a day" for the value it rejects. */
            validate: (days) => days.length > 0 || "Pick a day",
          }}
        />
      ),
      { defaultValues: { days: [] } }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("days"));

    expect(
      screen.getByRole("group", { name: "Days" })
    ).toHaveAccessibleDescription("Error Pick a day");
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Monday" })).toHaveFocus()
    );
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormWeekdayPicker
        disableController
        info={null}
        label="Days"
        name="days"
        onChange={onChange}
        value={["monday"]}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: "Tuesday" }));

    expect(onChange).toHaveBeenCalledWith(expect.anything(), [
      "monday",
      "tuesday",
    ]);
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormWeekdayPicker
        disableController
        info={null}
        label="Days"
        name="days"
      />,
      {
        theme: createTheme({
          components: {
            [formWeekdayPickerName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormWeekdayPickerUtilityClass("root")).toBe(
      formWeekdayPickerClasses.root
    );
  });
});
