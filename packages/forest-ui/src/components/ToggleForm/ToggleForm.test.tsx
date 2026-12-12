import { createTheme } from "@mui/material/styles";
import { createRef, PropsWithChildren } from "react";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  waitFor,
} from "../../../tests/utils/render";
import ToggleForm from "./ToggleForm";
import toggleFormClasses, { toggleFormName } from "./toggleFormClasses";

describe("ToggleForm", () => {
  it("always shows the header and shows the content only while open", async () => {
    /** The rendered form. */
    const { rerender } = renderWithProviders(
      <ToggleForm header={<span>Header</span>} open={false}>
        <span>Content</span>
      </ToggleForm>
    );
    expect(screen.getByText("Header")).toBeInTheDocument();
    expect(screen.queryByText("Content")).toBeNull();

    rerender(
      <ToggleForm header={<span>Header</span>} open>
        <span>Content</span>
      </ToggleForm>
    );
    expect(screen.getByText("Content")).toBeInTheDocument();

    rerender(
      <ToggleForm header={<span>Header</span>} open={false}>
        <span>Content</span>
      </ToggleForm>
    );
    await waitFor(() => expect(screen.queryByText("Content")).toBeNull());
    expect(screen.getByText("Header")).toBeInTheDocument();
  });

  it("applies the root, variant, collapse and content classes", () => {
    renderWithProviders(
      <ToggleForm data-testid="form" header="Header" open variant="outlined">
        Content
      </ToggleForm>
    );

    expect(screen.getByTestId("form")).toHaveClass(
      toggleFormClasses.root,
      toggleFormClasses.outlined
    );
    expect(
      screen.getByTestId("form").querySelector(`.${toggleFormClasses.collapse}`)
    ).not.toBeNull();
    expect(screen.getByText("Content")).toHaveClass(toggleFormClasses.content);
  });

  it("uses the standard variant by default", () => {
    renderWithProviders(
      <ToggleForm data-testid="form" header="Header" open={false} />
    );

    expect(screen.getByTestId("form")).toHaveClass(toggleFormClasses.standard);
  });

  it("shows the outlined border only while open", () => {
    /** The rendered form. */
    const { rerender } = renderWithProviders(
      <ToggleForm
        data-testid="form"
        header="Header"
        open={false}
        variant="outlined"
      />
    );
    expect(screen.getByTestId("form")).toHaveStyle({ borderWidth: "0px" });

    rerender(
      <ToggleForm data-testid="form" header="Header" open variant="outlined" />
    );
    expect(screen.getByTestId("form")).toHaveStyle({ borderWidth: "1px" });
  });

  it("keeps nested off the DOM", () => {
    renderWithProviders(
      <ToggleForm data-testid="form" header="Header" nested open />
    );

    expect(screen.getByTestId("form")).not.toHaveAttribute("nested");
  });

  it("renders the collapse slot with its slot props", () => {
    /**
     * Collapse replacement that shows its content only while in.
     *
     * @param props - The slot props.
     * @returns The content, or nothing.
     */
    function Reveal(props: PropsWithChildren<{ in: boolean; title: string }>) {
      return props.in ? (
        <section title={props.title}>{props.children}</section>
      ) : null;
    }

    renderWithProviders(
      <ToggleForm
        header="Header"
        open
        slotProps={{ collapse: { title: "Slot" } }}
        slots={{ collapse: Reveal }}
      >
        Content
      </ToggleForm>
    );

    expect(screen.getByTitle("Slot")).toHaveTextContent("Content");
  });

  it("forwards the ref to the root", () => {
    /** Ref for the root. */
    const ref = createRef<HTMLDivElement>();

    renderWithProviders(<ToggleForm header="Header" open={false} ref={ref} />);

    expect(ref.current).toHaveClass(toggleFormClasses.root);
  });

  it("reads default props from the theme", () => {
    renderWithProviders(
      <ToggleForm data-testid="form" header="Header" open={false} />,
      {
        theme: createTheme({
          components: {
            [toggleFormName]: { defaultProps: { variant: "sectioned" } },
          },
        }),
      }
    );

    expect(screen.getByTestId("form")).toHaveClass(toggleFormClasses.sectioned);
  });

  it("keeps the consumer's root and collapse classes", () => {
    renderWithProviders(
      <ToggleForm
        className="mine"
        data-testid="form"
        header="Header"
        open
        slotProps={{ collapse: { className: "my-collapse" } }}
      >
        Body
      </ToggleForm>
    );
    /** The root. */
    const root = screen.getByTestId("form");

    expect(root).toHaveClass(toggleFormClasses.root, "mine");
    expect(root.querySelector(`.${toggleFormClasses.collapse}`)).toHaveClass(
      "my-collapse"
    );
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <ToggleForm
        classes={{ root: "mine", content: "other" }}
        header="Header"
        open
      >
        Content
      </ToggleForm>
    );

    expect(document.querySelector(`.${toggleFormClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${toggleFormClasses.content}`)).toHaveClass(
      "other"
    );
  });
});

describe("ToggleForm accessibility", () => {
  it.each([
    ["open", true],
    ["closed", false],
  ])("has no violations while %s", async (_, open) => {
    renderWithProviders(
      <ToggleForm
        header={
          <label>
            <input defaultChecked={open} type="checkbox" /> Use a proxy
          </label>
        }
        open={open}
      >
        <label>
          Proxy URL <input type="url" />
        </label>
      </ToggleForm>
    );

    await expectNoA11yViolations();
  });
});
