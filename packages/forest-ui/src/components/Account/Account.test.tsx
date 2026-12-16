import MenuItem from "@mui/material/MenuItem";
import { createTheme } from "@mui/material/styles";
import { createRef, MouseEvent, ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import authenticationContext, {
  Authentication,
} from "../../contexts/authenticationContext";
import sessionContext, { Session } from "../../contexts/sessionContext";
import Account from "./Account";
import accountClasses, { accountName } from "./accountClasses";

/** A signed-in session. */
const session: Session = {
  user: { name: "Ada Lovelace", email: "ada@example.com" },
};

/**
 * Renders the element with a session and sign-in actions.
 *
 * @param ui - The element to render.
 * @param options - The session, the actions, and a theme.
 * @param options.session - The session; signed out by default.
 * @param options.authentication - The sign-in actions; mocked by default.
 * @param options.theme - The theme to render in.
 * @returns The sign-in actions.
 */
const renderAccount = (
  ui: ReactNode,
  options: {
    session?: Session | null;
    authentication?: Authentication | null;
    theme?: ReturnType<typeof createTheme>;
  } = {}
) => {
  /** The sign-in actions, mocked unless given. */
  const authentication =
    options.authentication === undefined
      ? { signIn: vi.fn(), signOut: vi.fn() }
      : options.authentication;
  renderWithProviders(
    <sessionContext.Provider value={options.session ?? null}>
      <authenticationContext.Provider value={authentication}>
        {ui}
      </authenticationContext.Provider>
    </sessionContext.Provider>,
    { theme: options.theme }
  );
  return authentication;
};

/**
 * Gets the avatar button.
 *
 * @returns The button.
 */
const avatarButton = () => screen.getByRole("button", { name: "Account" });

describe("Account", () => {
  describe("signed out", () => {
    it("shows a sign-in button that signs in", async () => {
      /** The sign-in actions. */
      const authentication = renderAccount(<Account />);

      await userEvent.click(screen.getByRole("button", { name: "Sign in" }));

      expect(authentication?.signIn).toHaveBeenCalledOnce();
      expect(screen.getByRole("button", { name: "Sign in" })).toHaveClass(
        accountClasses.root,
        accountClasses.signInButton
      );
    });

    it("renders nothing without authentication", () => {
      renderAccount(<Account />, { authentication: null });

      expect(screen.queryByRole("button")).toBeNull();
    });
  });

  describe("signed in", () => {
    it("shows the avatar button, closed", () => {
      renderAccount(<Account />, { session });

      expect(avatarButton()).toHaveClass(
        accountClasses.root,
        accountClasses.avatarButton
      );
      expect(avatarButton()).toHaveAttribute("aria-expanded", "false");
      expect(avatarButton()).toHaveTextContent("AL");
    });

    it("opens a popover with the user's details", async () => {
      renderAccount(<Account />, { session });
      /** The avatar button, found before the modal hides it. */
      const button = avatarButton();

      await userEvent.click(button);

      expect(button).toHaveAttribute("aria-expanded", "true");
      expect(screen.getByRole("presentation")).toHaveAttribute(
        "id",
        button.getAttribute("aria-controls")
      );
      expect(screen.getByText("Ada Lovelace")).toBeInTheDocument();
      expect(screen.getByText("ada@example.com")).toBeInTheDocument();
    });

    it("leaves the email out when the user has none", async () => {
      renderAccount(<Account />, {
        session: { user: { name: "Ada Lovelace", roles: ["admin"] } },
      });

      await userEvent.click(avatarButton());

      expect(screen.getByText("Ada Lovelace")).toBeInTheDocument();
      expect(
        document.querySelector(`.${accountClasses.email}`)
      ).not.toBeInTheDocument();
    });

    it("signs out from the popover and closes it", async () => {
      /** The sign-in actions. */
      const authentication = renderAccount(<Account />, { session });
      await userEvent.click(avatarButton());

      await userEvent.click(screen.getByRole("button", { name: "Sign out" }));

      expect(authentication?.signOut).toHaveBeenCalledOnce();
      await waitFor(() =>
        expect(avatarButton()).toHaveAttribute("aria-expanded", "false")
      );
    });

    it("opens a dialog named like the avatar button", async () => {
      renderAccount(<Account />, { session, authentication: null });

      /** The avatar button, hidden from the accessibility tree once open. */
      const button = avatarButton();
      expect(button).toHaveAttribute("aria-haspopup", "dialog");
      await userEvent.click(button);

      expect(button).toHaveAttribute(
        "aria-controls",
        screen.getByRole("dialog", { name: "Account" }).parentElement?.id
      );
    });

    it("leaves out the sign-out button without authentication", async () => {
      renderAccount(<Account />, { session, authentication: null });

      await userEvent.click(avatarButton());

      expect(screen.queryByRole("button", { name: "Sign out" })).toBeNull();
    });

    it("lists the children in a menu that closes the popover when used", async () => {
      /** Click callback of the menu item. */
      const onClick = vi.fn();
      renderAccount(
        <Account>
          <MenuItem onClick={onClick}>Settings</MenuItem>
        </Account>,
        { session }
      );
      await userEvent.click(avatarButton());

      /** The menu. */
      const menu = screen.getByRole("menu");
      expect(menu).toHaveClass(accountClasses.menu);
      await userEvent.click(screen.getByRole("menuitem", { name: "Settings" }));

      expect(onClick).toHaveBeenCalledOnce();
      await waitFor(() =>
        expect(avatarButton()).toHaveAttribute("aria-expanded", "false")
      );
    });

    it("renders no menu without children", async () => {
      renderAccount(<Account />, { session });

      await userEvent.click(avatarButton());

      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  it("replaces the labels", async () => {
    renderAccount(
      <Account labels={{ account: "Profile", signOut: "Log out" }} />,
      { session }
    );

    await userEvent.click(screen.getByRole("button", { name: "Profile" }));

    expect(screen.getByRole("button", { name: "Log out" })).toBeInTheDocument();
  });

  it("adds className to the root", () => {
    renderAccount(<Account className="mine" />, { session });

    expect(avatarButton()).toHaveClass(accountClasses.root, "mine");
  });

  it("passes slot props to the parts", async () => {
    renderAccount(
      <Account
        slotProps={{
          avatarButton: { id: "account-button" },
          signOutButton: { color: "error" },
        }}
      />,
      { session }
    );

    expect(avatarButton()).toHaveAttribute("id", "account-button");
    await userEvent.click(avatarButton());
    expect(screen.getByRole("button", { name: "Sign out" })).toHaveClass(
      "MuiButton-colorError"
    );
  });

  it.each([
    ["an object", { id: "account-paper" }],
    ["a function", () => ({ id: "account-paper" })],
  ])("keeps the popover's paper props given as %s", async (_, paper) => {
    renderAccount(
      <Account slotProps={{ popover: { slotProps: { paper } } }} />,
      {
        session,
      }
    );

    await userEvent.click(avatarButton());

    expect(screen.getByRole("dialog", { name: "Account" })).toHaveAttribute(
      "id",
      "account-paper"
    );
  });

  it("keeps slot classNames next to the component's classes", async () => {
    renderAccount(
      <Account
        slotProps={{
          avatarButton: { className: "my-avatar-button" },
          popover: { className: "my-popover" },
          menu: { className: "my-menu" },
          signOutButton: { className: "my-sign-out" },
        }}
      >
        <MenuItem>Settings</MenuItem>
      </Account>,
      { session }
    );

    expect(avatarButton()).toHaveClass(
      accountClasses.avatarButton,
      "my-avatar-button"
    );
    await userEvent.click(avatarButton());
    expect(document.querySelector(`.${accountClasses.popover}`)).toHaveClass(
      "my-popover"
    );
    expect(screen.getByRole("menu")).toHaveClass(
      accountClasses.menu,
      "my-menu"
    );
    expect(screen.getByRole("button", { name: "Sign out" })).toHaveClass(
      accountClasses.signOutButton,
      "my-sign-out"
    );
  });

  it("keeps the sign-in button's slot className", () => {
    renderAccount(
      <Account slotProps={{ signInButton: { className: "my-sign-in" } }} />
    );

    expect(screen.getByRole("button", { name: "Sign in" })).toHaveClass(
      accountClasses.signInButton,
      "my-sign-in"
    );
  });

  it("reads default props from the theme", () => {
    renderAccount(<Account />, {
      theme: createTheme({
        components: {
          [accountName]: { defaultProps: { labels: { signIn: "Log in" } } },
        },
      }),
    });

    expect(screen.getByRole("button", { name: "Log in" })).toBeInTheDocument();
  });

  it.each([
    ["signed in", session],
    ["signed out", null],
  ])("passes other props and the ref to the root, %s", (_, signedIn) => {
    /** Ref to the root. */
    const ref = createRef<HTMLButtonElement>();
    renderAccount(<Account className="mine" id="account" ref={ref} />, {
      session: signedIn,
    });

    /** The root. */
    const root = document.getElementById("account");
    expect(root).toHaveClass(accountClasses.root, "mine");
    expect(ref.current).toBe(root);
  });

  it("runs onClick first, which can stop the sign-in", async () => {
    /** Prevents the default action. */
    const onClick = vi.fn((event: MouseEvent) => event.preventDefault());
    /** The sign-in actions. */
    const authentication = renderAccount(<Account onClick={onClick} />);

    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));

    expect(onClick).toHaveBeenCalledOnce();
    expect(authentication?.signIn).not.toHaveBeenCalled();
  });

  it("adds classes to its slots", () => {
    renderAccount(<Account classes={{ root: "mine", avatar: "other" }} />, {
      session,
    });

    expect(document.querySelector(`.${accountClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${accountClasses.avatar}`)).toHaveClass(
      "other"
    );
  });
});

describe("Account accessibility", () => {
  it("has no violations when signed out", async () => {
    renderAccount(<Account />);

    await expectNoA11yViolations();
  });

  it("has no violations when signed in", async () => {
    renderAccount(<Account />, { session });

    await expectNoA11yViolations();
  });

  it("has no violations with the popover open", async () => {
    renderAccount(
      <Account>
        <MenuItem>Settings</MenuItem>
      </Account>,
      { session }
    );

    await userEvent.click(avatarButton());

    await expectNoA11yViolations();
  });
});
