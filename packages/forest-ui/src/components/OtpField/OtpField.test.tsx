import { createTheme } from "@mui/material/styles";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  fireEvent,
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import OtpField from "./OtpField";
import otpFieldClasses, { otpFieldName } from "./otpFieldClasses";

/**
 * Gets the boxes in order.
 *
 * @returns Every box's input element.
 */
function boxes(): HTMLInputElement[] {
  return screen.getAllByRole("textbox");
}

/**
 * Gets the values of the boxes in order.
 *
 * @returns Each box's character, or "" when empty.
 */
function boxValues(): string[] {
  return boxes().map((box) => box.value);
}

describe("OtpField", () => {
  it("renders six named boxes in a named group", () => {
    renderWithProviders(<OtpField />);

    expect(
      screen.getByRole("group", { name: "One-time code" })
    ).toBeInTheDocument();
    expect(boxes()).toHaveLength(6);
    expect(boxes()[0]).toHaveAccessibleName("Character 1 of 6");
    expect(boxes()[5]).toHaveAccessibleName("Character 6 of 6");
  });

  it("renders `length` boxes", () => {
    renderWithProviders(<OtpField length={4} />);

    expect(boxes()).toHaveLength(4);
    expect(boxes()[3]).toHaveAccessibleName("Character 4 of 4");
  });

  it("names the group with the label", () => {
    renderWithProviders(<OtpField label="Verification code" />);

    expect(
      screen.getByRole("group", { name: "Verification code" })
    ).toBeInTheDocument();
  });

  it("replaces the default text with `labels`", () => {
    renderWithProviders(
      <OtpField
        labels={{
          group: "Code",
          /**
           * Names a box by its position.
           *
           * @param index - The box's position, from 0.
           * @param length - The number of boxes.
           * @returns E.g. "Digit 1/4".
           */
          character: (index, length) => `Digit ${index + 1}/${length}`,
        }}
        length={4}
      />
    );

    expect(screen.getByRole("group", { name: "Code" })).toBeInTheDocument();
    expect(boxes()[1]).toHaveAccessibleName("Digit 2/4");
  });

  it("describes the group, not each box, with the helper text", () => {
    renderWithProviders(<OtpField helperText="Sent by text message" />);

    expect(screen.getByRole("group")).toHaveAccessibleDescription(
      "Sent by text message"
    );
    expect(boxes()[2]).not.toHaveAccessibleDescription();
  });

  it("announces the helper text as an alert only with `error`", () => {
    /** Re-renders with new props. */
    const { rerender } = renderWithProviders(<OtpField helperText="Hint" />);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    rerender(<OtpField error helperText="The code is wrong" />);

    expect(screen.getByRole("alert")).toHaveTextContent("The code is wrong");
  });

  it("stays controlled when `value` is undefined", async () => {
    /** Change callback. */
    const onChange = vi.fn();
    /** Re-renders with new props. */
    const { rerender } = renderWithProviders(
      <OtpField onChange={onChange} value={undefined} />
    );

    await userEvent.type(boxes()[0], "1");

    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), "1");
    expect(boxValues()).toEqual(["", "", "", "", "", ""]);

    rerender(<OtpField onChange={onChange} value="12" />);

    expect(boxValues()).toEqual(["1", "2", "", "", "", ""]);
  });

  it("asks for a one-time code and a numeric keyboard", () => {
    renderWithProviders(<OtpField />);

    expect(boxes()[0]).toHaveAttribute("autocomplete", "one-time-code");
    expect(boxes()[1]).toHaveAttribute("autocomplete", "off");
    expect(boxes()[0]).toHaveAttribute("inputmode", "numeric");
  });

  it("moves to the next box as characters are typed and reports the code", async () => {
    /** Spy for `onChange`. */
    const onChange = vi.fn();
    /** Spy for `onComplete`. */
    const onComplete = vi.fn();
    /** Simulated user. */
    const user = userEvent.setup();
    renderWithProviders(
      <OtpField length={4} onChange={onChange} onComplete={onComplete} />
    );

    await user.click(boxes()[0]);
    await user.keyboard("12");

    expect(boxValues()).toEqual(["1", "2", "", ""]);
    expect(boxes()[2]).toHaveFocus();
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), "12");
    expect(onComplete).not.toHaveBeenCalled();

    await user.keyboard("34");

    expect(boxValues()).toEqual(["1", "2", "3", "4"]);
    expect(onComplete).toHaveBeenCalledExactlyOnceWith("1234");
  });

  it("ignores characters that aren't allowed", async () => {
    /** Spy for `onChange`. */
    const onChange = vi.fn();
    /** Simulated user. */
    const user = userEvent.setup();
    renderWithProviders(<OtpField length={4} onChange={onChange} />);

    await user.click(boxes()[0]);
    await user.keyboard("a1-");

    expect(boxValues()).toEqual(["1", "", "", ""]);
    expect(onChange).toHaveBeenCalledOnce();
  });

  it("allows the characters `validateChar` accepts, with a full keyboard", async () => {
    /** Simulated user. */
    const user = userEvent.setup();
    renderWithProviders(
      <OtpField length={3} validateChar={(char) => /^[A-Z]$/.test(char)} />
    );

    expect(boxes()[0]).toHaveAttribute("inputmode", "text");

    await user.click(boxes()[0]);
    await user.keyboard("A1bC");

    expect(boxValues()).toEqual(["A", "C", ""]);
  });

  it("replaces the character of a filled box", async () => {
    /** Simulated user. */
    const user = userEvent.setup();
    renderWithProviders(<OtpField defaultValue="1234" length={4} />);

    await user.click(boxes()[1]);
    await user.keyboard("9");

    expect(boxValues()).toEqual(["1", "9", "3", "4"]);
    expect(boxes()[2]).toHaveFocus();
  });

  it("fills the first empty box when typing past it", async () => {
    /** Simulated user. */
    const user = userEvent.setup();
    renderWithProviders(<OtpField defaultValue="1" length={4} />);

    await user.click(boxes()[3]);
    await user.keyboard("2");

    expect(boxValues()).toEqual(["1", "2", "", ""]);
    expect(boxes()[2]).toHaveFocus();
  });

  it("clears with Backspace and moves back", async () => {
    /** Spy for `onChange`. */
    const onChange = vi.fn();
    /** Simulated user. */
    const user = userEvent.setup();
    renderWithProviders(
      <OtpField defaultValue="123" length={4} onChange={onChange} />
    );

    await user.click(boxes()[3]);
    await user.keyboard("{Backspace}");

    expect(boxValues()).toEqual(["1", "2", "", ""]);
    expect(boxes()[2]).toHaveFocus();
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), "12");

    await user.click(boxes()[1]);
    await user.keyboard("{Backspace}");

    expect(boxValues()).toEqual(["1", "", "", ""]);
    expect(boxes()[0]).toHaveFocus();
  });

  it("clears with Delete and stays", async () => {
    /** Simulated user. */
    const user = userEvent.setup();
    renderWithProviders(<OtpField defaultValue="123" length={4} />);

    await user.click(boxes()[0]);
    await user.keyboard("{Delete}");

    expect(boxValues()).toEqual(["2", "3", "", ""]);
    expect(boxes()[0]).toHaveFocus();
  });

  it("moves between boxes with the arrow keys, Home and End", async () => {
    /** Simulated user. */
    const user = userEvent.setup();
    renderWithProviders(<OtpField length={4} />);

    await user.click(boxes()[1]);
    await user.keyboard("{ArrowRight}");
    expect(boxes()[2]).toHaveFocus();

    await user.keyboard("{ArrowLeft}{ArrowLeft}{ArrowLeft}");
    expect(boxes()[0]).toHaveFocus();

    await user.keyboard("{End}");
    expect(boxes()[3]).toHaveFocus();

    await user.keyboard("{Home}");
    expect(boxes()[0]).toHaveFocus();
  });

  it("fills the boxes from the current one when pasting", async () => {
    /** Spy for `onComplete`. */
    const onComplete = vi.fn();
    /** Simulated user. */
    const user = userEvent.setup();
    renderWithProviders(
      <OtpField defaultValue="9" length={4} onComplete={onComplete} />
    );

    await user.click(boxes()[1]);
    await user.paste("12 3456");

    expect(boxValues()).toEqual(["9", "1", "2", "3"]);
    expect(boxes()[3]).toHaveFocus();
    expect(onComplete).toHaveBeenCalledExactlyOnceWith("9123");
  });

  it("fills every box when autofilled into the first", () => {
    /** Spy for `onChange`. */
    const onChange = vi.fn();
    renderWithProviders(<OtpField length={4} onChange={onChange} />);

    fireEvent.change(boxes()[0], { target: { value: "4321" } });

    expect(boxValues()).toEqual(["4", "3", "2", "1"]);
    expect(onChange).toHaveBeenCalledExactlyOnceWith(expect.anything(), "4321");
  });

  it("shows a controlled value", async () => {
    /**
     * Holds the code in state, as a consumer would.
     *
     * @returns The field.
     */
    function Controlled() {
      /** The code. */
      const [value, setValue] = useState("12");
      return (
        <OtpField
          length={4}
          onChange={(_, next) => setValue(next.replaceAll("3", "0"))}
          value={value}
        />
      );
    }
    /** Simulated user. */
    const user = userEvent.setup();
    renderWithProviders(<Controlled />);

    expect(boxValues()).toEqual(["1", "2", "", ""]);

    await user.click(boxes()[2]);
    await user.keyboard("3");

    expect(boxValues()).toEqual(["1", "2", "0", ""]);
  });

  it("masks the characters with `type` password", () => {
    /** The rendered field's container. */
    const { container } = renderWithProviders(
      <OtpField defaultValue="12" length={2} type="password" />
    );

    /** The boxes, which aren't textboxes once masked. */
    const inputs = container.querySelectorAll("input");
    expect(inputs).toHaveLength(2);
    expect(inputs[0]).toHaveAttribute("type", "password");
    expect(inputs[0]).toHaveValue("1");
  });

  it("focuses the first box with `autoFocus`", () => {
    renderWithProviders(<OtpField autoFocus />);

    expect(boxes()[0]).toHaveFocus();
  });

  it("disables every box", () => {
    renderWithProviders(<OtpField disabled length={3} />);

    for (const box of boxes()) expect(box).toBeDisabled();
  });

  it("marks every box invalid with `error`", () => {
    renderWithProviders(<OtpField error length={3} />);

    for (const box of boxes())
      expect(box).toHaveAttribute("aria-invalid", "true");
  });

  it("passes `slotProps.input` to every box", () => {
    renderWithProviders(
      <OtpField
        length={2}
        slotProps={{
          input: { slotProps: { htmlInput: { "data-testid": "box" } } },
        }}
      />
    );

    expect(screen.getAllByTestId("box")).toHaveLength(2);
  });

  it("applies the classes, className, other props and ref to the root", () => {
    /** Ref to the root element. */
    const ref = createRef<HTMLDivElement>();
    renderWithProviders(
      <OtpField
        className="custom"
        classes={{ root: "my-root", input: "my-input" }}
        data-testid="otp"
        length={2}
        ref={ref}
      />
    );

    /** The root element. */
    const root = screen.getByTestId("otp");
    expect(root).toHaveClass(otpFieldClasses.root, "my-root", "custom");
    expect(ref.current).toBe(root);
    expect(
      root.querySelectorAll(`.${otpFieldClasses.input}.my-input`)
    ).toHaveLength(2);
  });

  it("reads default props from the theme", () => {
    /** Theme that gives the component a default length. */
    const theme = createTheme({
      components: {
        [otpFieldName]: { defaultProps: { length: 3 } },
      },
    });

    renderWithProviders(<OtpField />, { theme });

    expect(boxes()).toHaveLength(3);
  });
});

describe("OtpField accessibility", () => {
  it("has no violations", async () => {
    renderWithProviders(<OtpField />);

    await expectNoA11yViolations();
  });

  it("has no violations with a label, helper text and an error", async () => {
    renderWithProviders(
      <OtpField
        defaultValue="12"
        error
        helperText="The code is wrong"
        label="Verification code"
      />
    );

    await expectNoA11yViolations();
  });

  it("has no violations when masked and disabled", async () => {
    renderWithProviders(<OtpField disabled type="password" />);

    await expectNoA11yViolations();
  });
});
