import { createTheme, hexToRgb } from "@mui/material/styles";
import { createRef, StrictMode } from "react";
import { describe, expect, it, vi } from "vitest";
import zxcvbn from "zxcvbn";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  fireEvent,
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import PasswordField from "./PasswordField";
import passwordFieldClasses, {
  passwordFieldName,
} from "./passwordFieldClasses";

/**
 * Gets the password input by its label.
 *
 * @returns The input.
 */
const input = () => screen.getByLabelText<HTMLInputElement>("Password");

/** Colour of an empty strength segment in the default theme. */
const emptyColor = hexToRgb(createTheme().palette.grey[600]);

/**
 * Counts the strength segments that are coloured in.
 *
 * @returns The number of filled segments.
 */
const filledSegments = () =>
  [
    ...document.querySelectorAll<HTMLElement>(
      `.${passwordFieldClasses.segment}`
    ),
  ].filter(
    (segment) => getComputedStyle(segment).backgroundColor !== emptyColor
  ).length;

describe("PasswordField", () => {
  it("renders a labelled password input with the root and input classes", () => {
    renderWithProviders(<PasswordField label="Password" />);

    expect(input()).toHaveAttribute("type", "password");
    expect(input()).toHaveAttribute("autocomplete", "new-password");
    expect(input().closest(`.${passwordFieldClasses.root}`)).not.toBeNull();
    expect(input().closest(`.${passwordFieldClasses.input}`)).not.toBeNull();
  });

  it("shows and hides the password with the visibility button", async () => {
    /** Visibility change callback. */
    const onVisibilityChange = vi.fn();
    renderWithProviders(
      <PasswordField label="Password" onVisibilityChange={onVisibilityChange} />
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Show password" })
    );
    expect(input()).toHaveAttribute("type", "text");
    expect(onVisibilityChange).toHaveBeenLastCalledWith(true);

    await userEvent.click(
      screen.getByRole("button", { name: "Hide password" })
    );
    expect(input()).toHaveAttribute("type", "password");
    expect(onVisibilityChange).toHaveBeenLastCalledWith(false);
  });

  it("starts visible with initialVisibility", () => {
    renderWithProviders(<PasswordField initialVisibility label="Password" />);

    expect(input()).toHaveAttribute("type", "text");
  });

  it("passes changes on to onChange", async () => {
    /** Change callback. */
    const onChange = vi.fn();
    renderWithProviders(<PasswordField label="Password" onChange={onChange} />);

    await userEvent.type(input(), "abc");

    expect(onChange).toHaveBeenCalledTimes(3);
    expect(input()).toHaveValue("abc");
  });

  it("renders five strength segments only with showStrength", () => {
    /** The rendered field without strength. */
    const { unmount } = renderWithProviders(<PasswordField label="Password" />);
    expect(
      document.querySelector(`.${passwordFieldClasses.strength}`)
    ).toBeNull();
    unmount();

    renderWithProviders(<PasswordField label="Password" showStrength />);

    expect(
      document.querySelectorAll(`.${passwordFieldClasses.segment}`)
    ).toHaveLength(5);
  });

  it("keeps value and ownerState off the segments' DOM elements", () => {
    renderWithProviders(<PasswordField label="Password" showStrength />);

    for (const segment of document.querySelectorAll(
      `.${passwordFieldClasses.segment}`
    )) {
      expect(segment).not.toHaveAttribute("value");
      expect(segment).not.toHaveAttribute("ownerstate");
    }
  });

  it("fills more segments for a stronger password", async () => {
    renderWithProviders(<PasswordField label="Password" showStrength />);
    expect(filledSegments()).toBe(0);

    fireEvent.change(input(), { target: { value: "password" } });
    await waitFor(() => expect(filledSegments()).toBe(1));

    fireEvent.change(input(), {
      target: { value: "correct horse battery staple 9!" },
    });
    await waitFor(() => expect(filledSegments()).toBe(5));

    fireEvent.change(input(), { target: { value: "" } });
    expect(filledSegments()).toBe(0);
  });

  it("rates the password with estimateStrength", async () => {
    /** Rates every password 2. */
    const estimateStrength = vi.fn(() => 2 as const);
    renderWithProviders(
      <PasswordField
        estimateStrength={estimateStrength}
        label="Password"
        showStrength
      />
    );

    fireEvent.change(input(), { target: { value: "secret" } });

    await waitFor(() => expect(filledSegments()).toBe(3));
    expect(estimateStrength).toHaveBeenLastCalledWith("secret");
  });

  it.each([
    [0, "error", "dark"],
    [1, "error", "main"],
    [2, "warning", "dark"],
    [3, "warning", "main"],
    [4, "success", "main"],
  ] as const)(
    "colours score %i's segments with the theme's %s.%s",
    async (score, colour, shade) => {
      /** A theme with distinct status colours. */
      const theme = createTheme({
        palette: {
          error: { main: "#aa0000", dark: "#550000" },
          warning: { main: "#aaaa00", dark: "#555500" },
          success: { main: "#00aa00" },
        },
      });
      renderWithProviders(
        <PasswordField
          estimateStrength={() => score}
          label="Password"
          showStrength
        />,
        { theme }
      );

      fireEvent.change(input(), { target: { value: "secret" } });

      await waitFor(() => expect(filledSegments()).toBe(score + 1));
      expect(
        document.querySelector(`.${passwordFieldClasses.segment}`)
      ).toHaveStyle({ backgroundColor: theme.palette[colour][shade] });
    }
  );

  it("exposes the strength as a meter while it's checked and once rated", async () => {
    /** Resolves the pending estimate. */
    let resolve: (score: 3) => void = () => {};
    renderWithProviders(
      <PasswordField
        estimateStrength={() =>
          new Promise((done) => {
            resolve = done;
          })
        }
        label="Password"
        showStrength
      />
    );
    /** The strength meter. */
    const meter = screen.getByRole("meter", { name: "Password strength" });
    expect(meter).toHaveAttribute("aria-valuetext", "No password");

    fireEvent.change(input(), { target: { value: "secret" } });
    expect(meter).toHaveAttribute("aria-valuetext", "Checking");

    await act(async () => resolve(3));
    expect(meter).toHaveAttribute("aria-valuenow", "3");
    expect(meter).toHaveAttribute("aria-valuetext", "Good");
  });

  it("doesn't re-rate the password when the parent re-renders", async () => {
    /** Rates every password 2. */
    const rate = vi.fn<(password: string) => 2>(() => 2);
    /** Re-renders with new props. */
    const { rerender } = renderWithProviders(
      <PasswordField
        estimateStrength={(password) => rate(password)}
        label="Password"
        showStrength
      />
    );
    fireEvent.change(input(), { target: { value: "secret" } });
    await waitFor(() => expect(filledSegments()).toBe(3));

    rerender(
      <PasswordField
        estimateStrength={(password) => rate(password)}
        label="Password"
        showStrength
      />
    );
    await act(async () => {});

    expect(rate).toHaveBeenCalledTimes(1);
  });

  it("logs a failed estimate and reads it as unavailable", async () => {
    /** Silences and records the logged error. */
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    renderWithProviders(
      <PasswordField
        estimateStrength={() => Promise.reject(new Error("No zxcvbn"))}
        label="Password"
        showStrength
      />
    );

    fireEvent.change(input(), { target: { value: "secret" } });

    await waitFor(() =>
      expect(screen.getByRole("meter")).toHaveAttribute(
        "aria-valuetext",
        "Unavailable"
      )
    );
    expect(error).toHaveBeenCalledWith(
      "PasswordField: estimateStrength failed",
      expect.any(Error)
    );
    error.mockRestore();
  });

  it("doesn't estimate the strength without showStrength", () => {
    /** Never expected to run. */
    const estimateStrength = vi.fn(() => 4 as const);
    renderWithProviders(
      <PasswordField estimateStrength={estimateStrength} label="Password" />
    );

    fireEvent.change(input(), { target: { value: "secret" } });

    expect(estimateStrength).not.toHaveBeenCalled();
  });

  it("ignores an estimate that arrives after the value changed", async () => {
    /** Resolvers of the pending estimates, by password. */
    const pending = new Map<string, (score: 0 | 4) => void>();
    renderWithProviders(
      <PasswordField
        estimateStrength={(password) =>
          new Promise((resolve) => pending.set(password, resolve))
        }
        label="Password"
        showStrength
      />
    );

    fireEvent.change(input(), { target: { value: "first" } });
    fireEvent.change(input(), { target: { value: "second" } });
    await act(async () => pending.get("first")?.(4));
    expect(filledSegments()).toBe(0);

    await act(async () => pending.get("second")?.(0));
    expect(filledSegments()).toBe(1);
  });

  it("follows a controlled value", async () => {
    /** The rendered field. */
    const { rerender } = renderWithProviders(
      <PasswordField
        estimateStrength={(password) => (password.length > 3 ? 4 : 0)}
        label="Password"
        onChange={() => {}}
        showStrength
        value="long password"
      />
    );
    await waitFor(() => expect(filledSegments()).toBe(5));

    rerender(
      <PasswordField
        estimateStrength={(password) => (password.length > 3 ? 4 : 0)}
        label="Password"
        onChange={() => {}}
        showStrength
        value=""
      />
    );

    expect(filledSegments()).toBe(0);
  });

  it.each([
    "correct horse battery staple 9!",
    "Tr0ub4dor",
    "tiger2007x",
    "kittens12",
    "password1",
  ])(
    "applies the score's class to the filled segments for %j",
    async (value) => {
      renderWithProviders(<PasswordField label="Password" showStrength />);
      fireEvent.change(input(), { target: { value } });
      /** Class of each score from 1 to 4, as documented. */
      const scoreClasses = [
        undefined,
        passwordFieldClasses.colorError_,
        passwordFieldClasses.colorWarning,
        passwordFieldClasses.colorSuccess,
        passwordFieldClasses.colorSuccess_,
      ];
      /** The class for this value's score. */
      const scoreClass = scoreClasses[zxcvbn(value).score];
      if (scoreClass) {
        await waitFor(() =>
          expect(document.querySelectorAll(`.${scoreClass}`)).toHaveLength(
            filledSegments()
          )
        );
        expect(filledSegments()).toBeGreaterThan(0);
      } else {
        await waitFor(() => expect(filledSegments()).toBe(1));
        expect(
          document.querySelectorAll(
            scoreClasses
              .filter(Boolean)
              .map((name) => `.${name}`)
              .join(",")
          )
        ).toHaveLength(0);
      }
    }
  );

  it("applies the disabled class to the root", () => {
    renderWithProviders(<PasswordField disabled label="Password" />);

    expect(input().closest(`.${passwordFieldClasses.root}`)).toHaveClass(
      passwordFieldClasses.disabled
    );
  });

  it("calls onVisibilityChange once per click under StrictMode", async () => {
    /** Visibility change callback. */
    const onVisibilityChange = vi.fn();
    renderWithProviders(
      <StrictMode>
        <PasswordField
          label="Password"
          onVisibilityChange={onVisibilityChange}
        />
      </StrictMode>
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Show password" })
    );

    expect(onVisibilityChange.mock.calls).toEqual([[true]]);
  });

  it.each([
    ["with an id", "pw"],
    ["without an id", undefined],
  ])("describes the input with the helper text %s", (_, id) => {
    renderWithProviders(
      <PasswordField
        helperText="At least 8 characters"
        id={id}
        label="Password"
      />
    );

    expect(input()).toHaveAccessibleDescription("At least 8 characters");
  });

  it("scores an initial value", async () => {
    renderWithProviders(
      <PasswordField
        label="Password"
        onChange={() => {}}
        showStrength
        value="correct horse battery staple 9!"
      />
    );

    await waitFor(() => expect(filledSegments()).toBe(5));
  });

  it("renders the helper text with an id derived from the field's id", () => {
    renderWithProviders(
      <PasswordField
        helperText="At least 8 characters"
        id="pw"
        label="Password"
      />
    );

    expect(screen.getByText("At least 8 characters")).toHaveAttribute(
      "id",
      "pw-helper-text"
    );
  });

  it("marks the helper text as an error", () => {
    renderWithProviders(
      <PasswordField error helperText="Too short" id="pw" label="Password" />
    );

    expect(screen.getByText("Too short")).toHaveClass(
      passwordFieldClasses.helperText,
      passwordFieldClasses.colorError
    );
  });

  it("forwards the ref to the input", () => {
    /** Ref for the field. */
    const ref = createRef<HTMLInputElement>();

    renderWithProviders(<PasswordField label="Password" ref={ref} />);

    expect(ref.current).toBe(screen.getByLabelText("Password"));
  });

  it("forwards both ref and inputRef to the input", () => {
    /** The `ref`. */
    const ref = createRef<HTMLInputElement>();
    /** The `inputRef`. */
    const inputRef = createRef<HTMLInputElement>();

    renderWithProviders(
      <PasswordField inputRef={inputRef} label="Password" ref={ref} />
    );

    expect(ref.current).toBe(screen.getByLabelText("Password"));
    expect(inputRef.current).toBe(ref.current);
  });

  it("suggests a new password by default", () => {
    renderWithProviders(<PasswordField label="Password" />);

    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "autocomplete",
      "new-password"
    );
  });

  it("takes autoComplete", () => {
    renderWithProviders(
      <PasswordField autoComplete="current-password" label="Password" />
    );

    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "autocomplete",
      "current-password"
    );
  });

  it("reads default props from the theme", () => {
    renderWithProviders(<PasswordField label="Password" />, {
      theme: createTheme({
        components: {
          [passwordFieldName]: { defaultProps: { initialVisibility: true } },
        },
      }),
    });

    expect(input()).toHaveAttribute("type", "text");
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <PasswordField
        classes={{ root: "mine", input: "other" }}
        label="Password"
      />
    );

    expect(document.querySelector(`.${passwordFieldClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(
      document.querySelector(`.${passwordFieldClasses.input}`)
    ).toHaveClass("other");
  });
});

describe("PasswordField accessibility", () => {
  it("has no violations with the password hidden", async () => {
    renderWithProviders(
      <PasswordField helperText="At least 8 characters" label="Password" />
    );

    await expectNoA11yViolations();
  });

  it("has no violations with the password shown and its strength", async () => {
    renderWithProviders(
      <PasswordField
        defaultValue="correct horse"
        initialVisibility
        label="Password"
        showStrength
      />
    );

    await expectNoA11yViolations();
  });

  it("has no violations with an error", async () => {
    renderWithProviders(
      <PasswordField error helperText="Too short" label="Password" />
    );

    await expectNoA11yViolations();
  });
});
