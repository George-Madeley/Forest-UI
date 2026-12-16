import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import NotiProvider from "../../providers/NotiProvider";
import InfoLabel from "./InfoLabel";
import infoLabelClasses, { infoLabelName } from "./infoLabelClasses";

/**
 * Gets the button that shows the info message.
 *
 * @returns The button.
 */
const showButton = () =>
  screen.getByRole("button", { name: "Show information" });

/**
 * Gets the root element.
 *
 * @returns The root.
 */
const root = () =>
  document.querySelector<HTMLElement>(`.${infoLabelClasses.root}`);

describe("InfoLabel", () => {
  it("renders the label beside the child", () => {
    renderWithProviders(
      <InfoLabel info="Help" label="Name" size="medium">
        <input aria-label="Field" />
      </InfoLabel>
    );

    expect(screen.getByText("Name")).toHaveClass(infoLabelClasses.label);
    expect(screen.getByLabelText("Field").parentElement).toHaveClass(
      infoLabelClasses.child
    );
    expect(root()).toHaveClass(infoLabelClasses.medium);
  });

  it.each([
    ["small", "Name"],
    ["small", undefined],
    ["medium", "Name"],
  ] as const)(
    "shows the actions before the info button at size %s, label %s",
    async (size, label) => {
      /** The render result. */
      const { container } = renderWithProviders(
        <InfoLabel
          actions={<button type="button">Reset</button>}
          info="Help"
          label={label}
          size={size}
        >
          <input aria-label="Field" />
        </InfoLabel>
      );
      /** The actions' container. */
      const actions = screen.getByRole("button", {
        name: "Reset",
      }).parentElement;

      expect(actions).toHaveClass(infoLabelClasses.actions);
      expect(actions?.nextElementSibling).toBe(showButton());
      expect(actions?.parentElement).toHaveClass(infoLabelClasses.info);
      await expectNoA11yViolations(container);
    }
  );

  it("shows the actions without info", () => {
    renderWithProviders(
      <InfoLabel
        actions={<button type="button">Reset</button>}
        info={null}
        label="Name"
      />
    );

    expect(screen.getAllByRole("button").map((b) => b.textContent)).toEqual([
      "Reset",
    ]);
  });

  it("renders no info button without info", () => {
    renderWithProviders(
      <InfoLabel info={null} label="Name">
        <input />
      </InfoLabel>
    );

    expect(screen.queryByRole("button")).toBeNull();
  });

  it.each(["small", "medium"] as const)(
    "applies the class for size %s",
    (size) => {
      renderWithProviders(<InfoLabel info="Help" label="Name" size={size} />);

      expect(root()).toHaveClass(infoLabelClasses[size]);
    }
  );

  it("applies the disabled class", () => {
    renderWithProviders(<InfoLabel disabled info="Help" label="Name" />);

    expect(root()).toHaveClass(infoLabelClasses.disabled);
  });

  describe("alert variant", () => {
    it("is the default, and toggles an alert with the message", async () => {
      renderWithProviders(<InfoLabel info="Help text" label="Name" />);
      expect(showButton()).toHaveAttribute("aria-expanded", "false");

      await userEvent.click(showButton());

      /** The button, now labelled for hiding. */
      const hide = screen.getByRole("button", { name: "Hide information" });
      expect(hide).toHaveAttribute("aria-expanded", "true");
      expect(screen.getByRole("alert")).toHaveTextContent("Help text");
      expect(screen.getByRole("alert")).toHaveClass(infoLabelClasses.alert);

      await userEvent.click(hide);
      expect(showButton()).toHaveAttribute("aria-expanded", "false");
    });

    it("gives the alert the severity", () => {
      renderWithProviders(
        <InfoLabel info="Broken" label="Name" severity="error" />
      );

      expect(screen.getByRole("alert", { hidden: true })).toHaveClass(
        "MuiAlert-colorError"
      );
    });

    it.each([
      ["above", "column"],
      ["below", "column-reverse"],
    ] as const)("places the alert %s the label", (position, direction) => {
      renderWithProviders(
        <InfoLabel
          info="Help"
          label="Name"
          slotProps={{ alert: { position } }}
        />
      );

      expect(document.querySelector(`.${infoLabelClasses.stack}`)).toHaveStyle({
        flexDirection: direction,
      });
    });

    it("swaps the icon from the slots when open", async () => {
      renderWithProviders(
        <InfoLabel
          info="Help"
          label="Name"
          slots={{
            infoIcon: <span>show</span>,
            infoCancelIcon: <span>hide</span>,
          }}
        />
      );
      expect(showButton()).toHaveTextContent("show");

      await userEvent.click(showButton());

      expect(
        screen.getByRole("button", { name: "Hide information" })
      ).toHaveTextContent("hide");
    });
  });

  describe("tooltip variant", () => {
    it("toggles a tooltip with the message", async () => {
      renderWithProviders(
        <InfoLabel info="Tip text" label="Name" variant="tooltip" />
      );
      expect(screen.queryByRole("tooltip")).toBeNull();

      await userEvent.click(showButton());
      expect(await screen.findByRole("tooltip")).toHaveTextContent("Tip text");

      await userEvent.click(
        screen.getByRole("button", { name: "Hide information" })
      );
      await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
    });

    it("describes the info button by the message", async () => {
      renderWithProviders(
        <InfoLabel info="Tip text" label="Name" variant="tooltip" />
      );
      /** The info button. */
      const button = screen.getByRole("button", { name: "Show information" });

      await userEvent.click(button);

      expect(await screen.findByRole("tooltip")).toBeInTheDocument();
      expect(button).toHaveAccessibleName("Hide information");
      expect(button).toHaveAccessibleDescription("Tip text");
    });

    it("takes the button's names from labels", async () => {
      renderWithProviders(
        <InfoLabel
          info="Tip text"
          label="Name"
          labels={{ show: "Afficher", hide: "Masquer" }}
          variant="tooltip"
        />
      );

      await userEvent.click(screen.getByRole("button", { name: "Afficher" }));

      expect(
        screen.getByRole("button", { name: "Masquer" })
      ).toBeInTheDocument();
    });

    it("closes the tooltip on Escape", async () => {
      renderWithProviders(
        <InfoLabel info="Tip text" label="Name" variant="tooltip" />
      );

      await userEvent.click(showButton());
      expect(await screen.findByRole("tooltip")).toBeInTheDocument();

      await userEvent.keyboard("{Escape}");

      await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
    });

    it("closes the tooltip on a click outside", async () => {
      renderWithProviders(
        <>
          <InfoLabel info="Tip text" label="Name" variant="tooltip" />
          <p>Elsewhere</p>
        </>
      );

      await userEvent.click(showButton());
      expect(await screen.findByRole("tooltip")).toBeInTheDocument();

      await userEvent.click(screen.getByText("Elsewhere"));

      await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
    });

    it("colours the tooltip without CSS variables", async () => {
      /** A theme without CSS variables, as createTheme gives by default. */
      const theme = createTheme();
      renderWithProviders(
        <InfoLabel
          info="Tip text"
          label="Name"
          severity="error"
          variant="tooltip"
        />,
        { theme }
      );

      await userEvent.click(showButton());

      expect(
        (await screen.findByRole("tooltip")).querySelector(
          ".MuiTooltip-tooltip"
        )
      ).toHaveStyle({ backgroundColor: theme.palette.error.main });
    });
  });

  it("greys out a disabled label without CSS variables", () => {
    /** A theme without CSS variables. */
    const theme = createTheme();
    renderWithProviders(<InfoLabel disabled info="Help" label="Name" />, {
      theme,
    });

    expect(screen.getByText("Name")).toHaveStyle({
      color: theme.palette.text.disabled,
    });
  });

  it("shows the info button for an info of 0", () => {
    renderWithProviders(<InfoLabel info={0} label="Name" />);

    expect(showButton()).toBeInTheDocument();
  });

  describe("noti variant", () => {
    it("shows the message as a notification", async () => {
      renderWithProviders(
        <NotiProvider>
          <InfoLabel info="Noti text" label="Name" variant="noti" />
        </NotiProvider>
      );

      await userEvent.click(showButton());

      expect(await screen.findByText("Noti text")).toBeInTheDocument();
    });
  });

  it("forwards the ref to the root", () => {
    /** Ref for the root. */
    const ref = createRef<HTMLDivElement>();

    renderWithProviders(<InfoLabel info="Help" label="Name" ref={ref} />);

    expect(ref.current).toBe(root());
  });

  it("reads default props from the theme", () => {
    renderWithProviders(<InfoLabel info="Tip" label="Name" />, {
      theme: createTheme({
        components: {
          [infoLabelName]: { defaultProps: { variant: "tooltip" } },
        },
      }),
    });

    expect(document.querySelector(`.${infoLabelClasses.stack}`)).toBeNull();
  });

  describe("accessibility", () => {
    it("has no violations when closed", async () => {
      renderWithProviders(
        <InfoLabel info="Help text" label="Name">
          <input aria-label="Name" />
        </InfoLabel>
      );

      await expectNoA11yViolations();
    });

    it("has no violations with the alert open", async () => {
      renderWithProviders(<InfoLabel info="Help text" label="Name" />);

      await userEvent.click(showButton());

      await expectNoA11yViolations();
    });

    it("has no violations with the tooltip open", async () => {
      renderWithProviders(
        <InfoLabel info="Tip text" label="Name" variant="tooltip" />
      );

      await userEvent.click(showButton());
      await screen.findByRole("tooltip");

      await expectNoA11yViolations();
    });
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <InfoLabel
        classes={{ root: "mine", label: "other" }}
        info="Help"
        label="Name"
      >
        <input aria-label="Field" />
      </InfoLabel>
    );

    expect(document.querySelector(`.${infoLabelClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${infoLabelClasses.label}`)).toHaveClass(
      "other"
    );
  });
});
