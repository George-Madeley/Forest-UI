import { EnumLabelCollection } from "@forest/ui/modules/labels";
import MenuItem from "@mui/material/MenuItem";
import { createTheme } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderForm } from "../../../tests/utils/form";
import {
  act,
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import FormSelect from "./FormSelect";
import formSelectClasses, {
  formSelectName,
  getFormSelectUtilityClass,
} from "./formSelectClasses";

/** The form's values. */
interface Values {
  /** How the device connects. */
  mode: number | "";
}

/** The modes, as a labels collection. */
const modeLabels = EnumLabelCollection.from([
  { key: "AUTO", label: "Automatic", value: 1 },
  { key: "MANUAL", label: "Manual", value: 2 },
]);

describe("FormSelect", () => {
  it("chooses an option from a labels collection", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormSelect
          control={control}
          helperText="How the device connects"
          info={null}
          label="Mode"
          name="mode"
          options={modeLabels}
        />
      ),
      { defaultValues: { mode: 1 } }
    );
    /** The select. */
    const select = screen.getByRole("combobox", { name: "Mode" });

    expect(select).toHaveTextContent("Automatic");
    expect(select).toHaveAccessibleDescription("How the device connects");
    expect(container.querySelector("#mode")).toHaveClass(
      formSelectClasses.root
    );
    await expectNoA11yViolations(container);

    await userEvent.click(select);
    await expectNoA11yViolations(document.body);
    await userEvent.click(screen.getByRole("option", { name: "Manual" }));

    expect(form().getValues("mode")).toBe(2);
  });

  it("adds children after the options", async () => {
    renderForm<Values>(
      (control) => (
        <FormSelect
          control={control}
          info={null}
          label="Mode"
          name="mode"
          options={[{ label: "Off", value: 0, disabled: true }]}
        >
          <MenuItem value={3}>Custom</MenuItem>
        </FormSelect>
      ),
      { defaultValues: { mode: "" } }
    );

    await userEvent.click(screen.getByRole("combobox", { name: "Mode" }));

    expect(
      screen.getAllByRole("option").map((option) => option.textContent)
    ).toEqual(["Off", "Custom"]);
    expect(screen.getByRole("option", { name: "Off" })).toHaveAttribute(
      "aria-disabled",
      "true"
    );
  });

  it("shows a validation error", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormSelect
          control={control}
          info={null}
          label="Mode"
          name="mode"
          options={modeLabels}
          rules={{ required: "Choose a mode" }}
        />
      ),
      { defaultValues: { mode: "" } }
    );

    await act(() => form().trigger());

    expect(
      screen.getByRole("combobox", { name: "Mode" })
    ).toHaveAccessibleDescription("Choose a mode");
    await expectNoA11yViolations(container);
  });

  it("shows the label itself with disableLabel", async () => {
    /** The render result. */
    const { container } = renderForm<Values>(
      (control) => (
        <FormSelect
          control={control}
          disableLabel
          info={null}
          label="Mode"
          name="mode"
          options={modeLabels}
        />
      ),
      { defaultValues: { mode: 1 } }
    );

    expect(screen.getByRole("combobox", { name: "Mode" })).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it("takes its value from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormSelect
        disableController
        info={null}
        label="Mode"
        name="mode"
        onChange={onChange}
        options={modeLabels}
        value={2}
      />
    );

    expect(screen.getByRole("combobox", { name: "Mode" })).toHaveTextContent(
      "Manual"
    );

    await userEvent.click(screen.getByRole("combobox", { name: "Mode" }));
    await userEvent.click(screen.getByRole("option", { name: "Automatic" }));

    expect(onChange).toHaveBeenCalledOnce();
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormSelect
        disableController
        info={null}
        label="Mode"
        name="mode"
        value=""
      />,
      {
        theme: createTheme({
          components: {
            [formSelectName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormSelectUtilityClass("root")).toBe(formSelectClasses.root);
  });
});
