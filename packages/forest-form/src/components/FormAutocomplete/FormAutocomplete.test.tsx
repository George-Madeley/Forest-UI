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
import FormAutocomplete from "./FormAutocomplete";
import formAutocompleteClasses, {
  formAutocompleteName,
  getFormAutocompleteUtilityClass,
} from "./formAutocompleteClasses";

/** The sites to pick from. */
const sites = ["Leeds", "York", "Hull"];

/** The form's values. */
interface Values {
  /** The site. */
  site: string | null;
  /** The sites. */
  sites: string[];
}

describe("FormAutocomplete", () => {
  it("binds the chosen option", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** Records the blurs. */
    const onBlur = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormAutocomplete
          control={control}
          helperText="The site the device is at"
          info="Sites are set up by an admin."
          label="Site"
          name="site"
          onBlur={onBlur}
          onChange={onChange}
          options={sites}
        />
      ),
      { defaultValues: { site: null, sites: [] } }
    );
    /** The input. */
    const input = screen.getByRole("combobox", { name: "Site" });

    await userEvent.type(input, "Yo");
    await userEvent.click(screen.getByRole("option", { name: "York" }));
    await userEvent.tab();

    expect(form().getValues("site")).toBe("York");
    expect(onChange).toHaveBeenCalledWith(
      expect.anything(),
      "York",
      "selectOption",
      expect.anything()
    );
    expect(onBlur).toHaveBeenCalled();
    expect(input).toHaveAccessibleDescription("The site the device is at");
    expect(container.querySelector("#site")).toHaveClass(
      formAutocompleteClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("binds a list with multiple", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormAutocomplete
          control={control}
          info={null}
          label="Sites"
          multiple
          name="sites"
          options={sites}
        />
      ),
      { defaultValues: { site: null, sites: ["Hull"] } }
    );

    await userEvent.click(screen.getByRole("combobox", { name: "Sites" }));
    await userEvent.click(screen.getByRole("option", { name: "Leeds" }));

    expect(form().getValues("sites")).toEqual(["Hull", "Leeds"]);
    await expectNoA11yViolations(container);
  });

  it("shows a validation error and focuses the input", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormAutocomplete
          control={control}
          info={null}
          label="Site"
          name="site"
          options={sites}
          rules={{ required: "Pick a site" }}
        />
      ),
      { defaultValues: { site: null, sites: [] } }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("site"));

    /** The input. */
    const input = screen.getByRole("combobox", { name: "Site" });
    expect(input).toHaveAccessibleDescription("Error Pick a site");
    expect(input).toHaveAttribute("aria-invalid", "true");
    await waitFor(() => expect(input).toHaveFocus());
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result. */
    const { container } = renderWithProviders(
      <FormAutocomplete
        disableController
        hideInfo
        info={null}
        label="Site"
        name="site"
        onChange={onChange}
        options={sites}
        value="Hull"
      />
    );
    /** The input. */
    const input = screen.getByRole("combobox", { name: "Site" });

    expect(input).toHaveValue("Hull");
    await userEvent.click(input);
    await userEvent.click(screen.getByRole("option", { name: "Leeds" }));

    expect(onChange).toHaveBeenCalledWith(
      expect.anything(),
      "Leeds",
      "selectOption",
      expect.anything()
    );
    await expectNoA11yViolations(container);
  });
  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormAutocomplete
        disableController
        info={null}
        label="Field"
        name="field"
        options={sites}
      />,
      {
        theme: createTheme({
          components: {
            [formAutocompleteName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormAutocompleteUtilityClass("root")).toBe(
      formAutocompleteClasses.root
    );
  });
});
