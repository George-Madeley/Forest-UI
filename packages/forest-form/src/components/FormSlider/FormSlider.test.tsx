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
import FormSlider from "./FormSlider";
import formSliderClasses, {
  formSliderName,
  getFormSliderUtilityClass,
} from "./formSliderClasses";

/** The form's values. */
interface Values {
  /** The volume. */
  volume: number;
  /** The range of channels. */
  channels: number[];
}

describe("FormSlider", () => {
  it("names the slider and binds its value", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** Records the blurs. */
    const onBlur = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormSlider
          control={control}
          helperText="The speaker's volume"
          info="0 mutes it."
          label="Volume"
          max={10}
          name="volume"
          onBlur={onBlur}
          onChange={onChange}
        />
      ),
      { defaultValues: { volume: 5, channels: [1, 4] } }
    );
    /** The slider's thumb. */
    const slider = screen.getByRole("slider", { name: "Volume" });

    slider.focus();
    await userEvent.keyboard("{ArrowRight}");
    await userEvent.tab();

    expect(form().getValues("volume")).toBe(6);
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), 6, 0);
    expect(onBlur).toHaveBeenCalled();
    expect(slider).toHaveAccessibleDescription("The speaker's volume");
    expect(container.querySelector("#volume")).toHaveClass(
      formSliderClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("binds a range", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormSlider
          control={control}
          info={null}
          label="Channels"
          max={10}
          name="channels"
        />
      ),
      { defaultValues: { volume: 5, channels: [1, 4] } }
    );
    /** The range's thumbs. */
    const thumbs = screen.getAllByRole("slider", { name: "Channels" });

    thumbs[1].focus();
    await userEvent.keyboard("{ArrowRight}");

    expect(form().getValues("channels")).toEqual([1, 5]);
    await expectNoA11yViolations(container);
  });

  it("shows a validation error and focuses the thumb", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormSlider
          control={control}
          info={null}
          label="Volume"
          name="volume"
          rules={{ min: { value: 6, message: "Turn it up" } }}
        />
      ),
      { defaultValues: { volume: 5, channels: [] } }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("volume"));

    /** The slider's thumb. */
    const slider = screen.getByRole("slider", { name: "Volume" });
    expect(slider).toHaveAccessibleDescription("Error Turn it up");
    await waitFor(() => expect(slider).toHaveFocus());
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result. */
    const { container } = renderWithProviders(
      <FormSlider
        disableController
        hideInfo
        info={null}
        label="Volume"
        name="volume"
        onChange={onChange}
        value={3}
      />
    );
    /** The slider's thumb. */
    const slider = screen.getByRole("slider", { name: "Volume" });

    expect(slider).toHaveValue("3");
    fireEvent.change(slider, { target: { value: 4 } });

    expect(onChange).toHaveBeenCalledWith(expect.anything(), 4, 0);
    await expectNoA11yViolations(container);
  });
  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormSlider disableController info={null} label="Field" name="field" />,
      {
        theme: createTheme({
          components: {
            [formSliderName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormSliderUtilityClass("root")).toBe(formSliderClasses.root);
  });
});
