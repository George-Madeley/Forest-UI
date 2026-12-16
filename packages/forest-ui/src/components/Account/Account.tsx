"use client";

import LogoutIcon from "@mui/icons-material/Logout";
import { AvatarProps } from "@mui/material/Avatar";
import Button, { ButtonProps } from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import MenuList, { MenuListProps } from "@mui/material/MenuList";
import Popover, { PopoverProps } from "@mui/material/Popover";
import Stack from "@mui/material/Stack";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import {
  ButtonHTMLAttributes,
  MouseEvent,
  PropsWithChildren,
  Ref,
  useContext,
  useId,
  useState,
} from "react";

import authenticationContext from "../../contexts/authenticationContext";
import useSession from "../../hooks/useSession";
import { mergeClasses } from "../../utils/classes";
import accountClasses, { AccountClasses, accountName } from "./accountClasses";
import AccountPreview from "./AccountPreview";

/**
 * Text shown by `Account`.
 */
export interface AccountLabels {
  /** The sign-in button. */
  signIn: string;
  /** The sign-out button. */
  signOut: string;
  /** Tooltip and accessible name of the avatar button. */
  account: string;
}

/**
 * Props forwarded to each part of `Account`.
 */
export interface AccountSlotProps {
  /** The sign-in button shown while signed out. */
  signInButton?: Partial<ButtonProps>;
  /** The avatar button that opens the popover. */
  avatarButton?: Partial<IconButtonProps>;
  /** Every avatar. */
  avatar?: AvatarProps;
  /** The popover. */
  popover?: Partial<PopoverProps>;
  /** The menu holding `children`. */
  menu?: Partial<MenuListProps>;
  /** The sign-out button. */
  signOutButton?: Partial<ButtonProps>;
}

/**
 * Account props. Other props and the ref go to the root element: the avatar
 * button, or the sign-in button while signed out.
 */
export interface AccountProps
  extends
    PropsWithChildren,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "color"> {
  /** Replaces the default text. */
  labels?: Partial<AccountLabels>;
  /** Props forwarded to each part of the component. */
  slotProps?: AccountSlotProps;
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<AccountClasses>;
  /** Class name applied to the root element. */
  className?: string;
  /** Styles applied to the root element. */
  sx?: SxProps<Theme>;
  /** Ref to the root element. */
  ref?: Ref<HTMLButtonElement>;
  /**
   * Runs before the root button's own action, opening the menu or signing in;
   * call `event.preventDefault()` to skip that action.
   */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

/** Default text of `Account`. */
const defaultLabels: AccountLabels = {
  signIn: "Sign in",
  signOut: "Sign out",
  account: "Account",
};

/**
 * Sign-in button shown while signed out.
 */
const AccountSignInButton = styled(Button, {
  name: accountName,
  slot: "signInButton",
  /**
   * Applies the root and sign-in button overrides.
   *
   * @param _props - Unused.
   * @param styles - Style overrides registered for this component.
   * @returns The override styles.
   */
  overridesResolver: (_props, styles) => [styles.root, styles.signInButton],
})({ textTransform: "none" });

/**
 * Avatar button that opens the account popover.
 */
const AccountAvatarButton = styled(IconButton, {
  name: accountName,
  slot: "avatarButton",
  /**
   * Applies the root and avatar button overrides.
   *
   * @param _props - Unused.
   * @param styles - Style overrides registered for this component.
   * @returns The override styles.
   */
  overridesResolver: (_props, styles) => [styles.root, styles.avatarButton],
})({ padding: 4 });

/**
 * Popover with the user's details and the sign-out button.
 */
const AccountPopover = styled(Popover, {
  name: accountName,
  slot: "popover",
})({});

/**
 * Menu holding the items passed as `children`.
 */
const AccountMenu = styled(MenuList, {
  name: accountName,
  slot: "menu",
})({});

/**
 * Row holding the sign-out button.
 */
const AccountFooter = styled(Stack, {
  name: accountName,
  slot: "footer",
})(({ theme }) => ({
  padding: theme.spacing(1),
}));

/**
 * Sign-out button.
 */
const AccountSignOutButton = styled(Button, {
  name: accountName,
  slot: "signOutButton",
})({ textTransform: "none" });

/**
 * Shows the signed-in user's avatar, which opens a popover with their details
 * and a sign-out button, or a sign-in button while signed out. Reads the
 * session and sign-in actions passed to `AppProvider`. Renders nothing when
 * signed out without `authentication`.
 *
 * @param inProps - The component props.
 * @returns The account element.
 */
export default function Account(inProps: AccountProps) {
  /** Props merged with theme default props for `ForestAccount`. */
  const themedProps: AccountProps = useThemeProps({
    props: inProps,
    name: accountName,
  });
  /** Props forwarded to the parts; `rootProps` go to the root button. */
  const {
    children,
    slotProps,
    className,
    classes: classesProp,
    sx,
    labels: labelsProp,
    onClick,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(accountClasses, classesProp);
  /** Text of the component. */
  const labels = { ...defaultLabels, ...labelsProp };
  /** The current session. */
  const session = useSession();
  /** Sign-in and sign-out actions, if provided. */
  const authentication = useContext(authenticationContext);
  /** Element the popover is anchored to while open. */
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  /** Id linking the avatar button to the popover. */
  const popoverId = useId();

  /**
   * Joins class names, skipping empty ones.
   *
   * @param classNames - The class names, some possibly undefined.
   * @returns The space-separated class names.
   */
  const joinClasses = (...classNames: (string | undefined)[]) =>
    classNames.filter(Boolean).join(" ");

  /**
   * Runs the consumer's `onClick` on the root button, then `action` unless
   * the event's default was prevented.
   *
   * @param action - What the root button does.
   * @returns The click handler.
   */
  const handleClick =
    (action: (event: MouseEvent<HTMLButtonElement>) => void) =>
    (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (!event.defaultPrevented) action(event);
    };

  /**
   * Class names of the root element.
   *
   * @param slot - The class of the slot rendered as the root.
   * @param slotClassName - The consumer's class for that slot.
   * @returns The root's class names.
   */
  const rootClassName = (slot: string, slotClassName?: string) =>
    joinClasses(classes.root, slot, className, slotClassName);

  /** The signed-in user, if any. */
  const user = session?.user;
  if (!user) {
    if (!authentication) return null;
    return (
      <AccountSignInButton
        disableElevation
        size="small"
        variant="contained"
        {...rootProps}
        onClick={handleClick(() => authentication.signIn())}
        sx={sx}
        {...slotProps?.signInButton}
        className={rootClassName(
          classes.signInButton,
          slotProps?.signInButton?.className
        )}
      >
        {labels.signIn}
      </AccountSignInButton>
    );
  }

  /** Whether the popover is open. */
  const open = anchorEl !== null;

  /** The consumer's props for the popover's paper, object or function. */
  const paperSlotProps = slotProps?.popover?.slotProps?.paper;

  return (
    <>
      <Tooltip title={labels.account}>
        <AccountAvatarButton
          aria-label={labels.account}
          {...rootProps}
          aria-controls={open ? popoverId : undefined}
          aria-expanded={open}
          aria-haspopup="dialog"
          onClick={handleClick((event) => setAnchorEl(event.currentTarget))}
          sx={sx}
          {...slotProps?.avatarButton}
          className={rootClassName(
            classes.avatarButton,
            slotProps?.avatarButton?.className
          )}
        >
          <AccountPreview
            avatarProps={slotProps?.avatar}
            classes={classesProp}
            user={user}
          />
        </AccountAvatarButton>
      </Tooltip>
      <AccountPopover
        anchorEl={anchorEl}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        id={popoverId}
        onClose={() => setAnchorEl(null)}
        open={open}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        {...slotProps?.popover}
        className={joinClasses(classes.popover, slotProps?.popover?.className)}
        slotProps={{
          ...slotProps?.popover?.slotProps,
          /**
           * Names the paper as a dialog; the consumer's props win.
           *
           * @param ownerState - The popover's state.
           * @returns The paper's props, named as a dialog.
           */
          paper: (ownerState) => ({
            "aria-label": labels.account,
            role: "dialog",
            ...(typeof paperSlotProps === "function"
              ? paperSlotProps(ownerState)
              : paperSlotProps),
          }),
        }}
      >
        <AccountPreview
          avatarProps={slotProps?.avatar}
          classes={classesProp}
          user={user}
          variant="expanded"
        />
        {children && (
          <>
            <Divider />
            <AccountMenu
              onClick={() => setAnchorEl(null)}
              {...slotProps?.menu}
              className={joinClasses(classes.menu, slotProps?.menu?.className)}
            >
              {children}
            </AccountMenu>
          </>
        )}
        {authentication && (
          <>
            <Divider />
            <AccountFooter className={classes.footer}>
              <AccountSignOutButton
                fullWidth
                onClick={() => {
                  setAnchorEl(null);
                  authentication.signOut();
                }}
                size="small"
                startIcon={<LogoutIcon />}
                variant="outlined"
                {...slotProps?.signOutButton}
                className={joinClasses(
                  classes.signOutButton,
                  slotProps?.signOutButton?.className
                )}
              >
                {labels.signOut}
              </AccountSignOutButton>
            </AccountFooter>
          </>
        )}
      </AccountPopover>
    </>
  );
}
