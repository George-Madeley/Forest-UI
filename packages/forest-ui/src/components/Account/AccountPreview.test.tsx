import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderWithProviders, screen } from "../../../tests/utils/render";
import accountClasses from "./accountClasses";
import AccountPreview from "./AccountPreview";

describe("AccountPreview", () => {
  it("shows only the avatar when condensed", () => {
    renderWithProviders(
      <AccountPreview
        user={{ name: "Ada Lovelace", email: "ada@example.com" }}
      />
    );

    expect(screen.getByText("AL")).toHaveClass(accountClasses.avatar);
    expect(screen.queryByText("Ada Lovelace")).toBeNull();
    expect(screen.queryByText("ada@example.com")).toBeNull();
  });

  it("shows the name and email when expanded", () => {
    renderWithProviders(
      <AccountPreview
        user={{ name: "Ada Lovelace", email: "ada@example.com" }}
        variant="expanded"
      />
    );

    expect(screen.getByText("Ada Lovelace")).toHaveClass(accountClasses.name);
    expect(screen.getByText("ada@example.com")).toHaveClass(
      accountClasses.email
    );
  });

  it("leaves out a missing name or email", () => {
    renderWithProviders(
      <AccountPreview user={{ email: "ada@example.com" }} variant="expanded" />
    );

    expect(document.querySelector(`.${accountClasses.name}`)).toBeNull();
    expect(screen.getByText("ada@example.com")).toBeInTheDocument();
  });

  it.each([
    ["Ada", "A"],
    ["ada  byron lovelace", "AB"],
  ])("uses the initials of %s", (name, expected) => {
    renderWithProviders(<AccountPreview user={{ name }} />);

    expect(screen.getByText(expected)).toBeInTheDocument();
  });

  it("shows the image, described by the name or email", () => {
    /** The rendered preview. */
    const { rerender } = renderWithProviders(
      <AccountPreview
        user={{ name: "Ada", email: "ada@example.com", image: "/ada.png" }}
      />
    );
    expect(screen.getByRole("img", { name: "Ada" })).toHaveAttribute(
      "src",
      "/ada.png"
    );

    rerender(
      <AccountPreview user={{ email: "ada@example.com", image: "/ada.png" }} />
    );
    expect(
      screen.getByRole("img", { name: "ada@example.com" })
    ).toBeInTheDocument();
  });

  it.each([
    ["condensed", "32px"],
    ["expanded", "48px"],
  ] as const)("sizes the %s avatar at %s", (variant, size) => {
    renderWithProviders(
      <AccountPreview user={{ name: "Ada" }} variant={variant} />
    );

    expect(screen.getByText("A")).toHaveStyle({ width: size, height: size });
  });

  it("merges the avatar props", () => {
    renderWithProviders(
      <AccountPreview
        avatarProps={{ className: "mine", sx: { width: 20 } }}
        user={{ name: "Ada" }}
      />
    );

    expect(screen.getByText("A")).toHaveClass(accountClasses.avatar, "mine");
    expect(screen.getByText("A")).toHaveStyle({ width: "20px" });
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <AccountPreview
        classes={{ preview: "mine", name: "other" }}
        user={{ name: "Ada Lovelace", email: "ada@example.com" }}
        variant="expanded"
      />
    );

    expect(document.querySelector(`.${accountClasses.preview}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${accountClasses.name}`)).toHaveClass(
      "other"
    );
  });
});

describe("AccountPreview accessibility", () => {
  it("has no violations when condensed", async () => {
    renderWithProviders(
      <AccountPreview
        user={{ name: "Ada Lovelace", email: "ada@example.com" }}
      />
    );

    await expectNoA11yViolations();
  });

  it("has no violations when expanded, with an image", async () => {
    renderWithProviders(
      <AccountPreview
        user={{
          name: "Ada Lovelace",
          email: "ada@example.com",
          image: "/ada.png",
        }}
        variant="expanded"
      />
    );

    await expectNoA11yViolations();
  });
});
