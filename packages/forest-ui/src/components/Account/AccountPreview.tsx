"use client";

import Avatar, { AvatarProps } from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";

import { SessionUser } from "../../contexts/sessionContext";
import accountClasses, { accountName } from "./accountClasses";

/**
 * How much of the user `AccountPreview` shows.
 *
 * - `"condensed"` — the avatar only.
 * - `"expanded"` — the avatar, name, and email address.
 */
export type AccountPreviewVariant = "condensed" | "expanded";

/**
 * Account Preview props.
 */
export interface AccountPreviewProps {
  /** The user to show. */
  user: SessionUser;
  /**
   * How much of the user to show.
   * @default "condensed"
   */
  variant?: AccountPreviewVariant;
  /** Props forwarded to the `Avatar`. */
  avatarProps?: AvatarProps;
}

/**
 * The user's details, laid out next to the avatar.
 */
const AccountPreviewRoot = styled(Stack, {
  name: accountName,
  slot: "preview",
})(({ theme }) => ({
  flexDirection: "row",
  alignItems: "center",
  gap: theme.spacing(2),
  padding: theme.spacing(1, 2),
  minWidth: 0,
}));

/**
 * Returns up to two initials from a name, for avatars without an image.
 *
 * @param name - The user's name.
 * @returns The initials, or `undefined` without a name.
 */
function initials(name?: string | null) {
  return (
    name
      ?.split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("") || undefined
  );
}

/**
 * Shows a user as an avatar, or as an avatar with their name and email.
 *
 * @param props - The component props.
 * @returns The preview element.
 */
export default function AccountPreview(props: AccountPreviewProps) {
  /** The user, variant, and avatar props. */
  const { user, variant = "condensed", avatarProps } = props;
  /** Diameter of the avatar in pixels. */
  const size = variant === "expanded" ? 48 : 32;

  /** The user's avatar, with their initials when there's no image. */
  const avatar = (
    <Avatar
      alt={user.name ?? user.email ?? ""}
      src={user.image ?? undefined}
      {...avatarProps}
      className={[accountClasses.avatar, avatarProps?.className ?? ""].join(
        " "
      )}
      sx={[{ width: size, height: size }, ...[avatarProps?.sx ?? []].flat()]}
    >
      {initials(user.name)}
    </Avatar>
  );

  if (variant === "condensed") return avatar;

  return (
    <AccountPreviewRoot className={accountClasses.preview}>
      {avatar}
      <Stack sx={{ minWidth: 0 }}>
        {user.name && (
          <Typography
            className={accountClasses.name}
            noWrap
            sx={{ fontWeight: "bold" }}
            variant="body2"
          >
            {user.name}
          </Typography>
        )}
        {user.email && (
          <Typography className={accountClasses.email} noWrap variant="caption">
            {user.email}
          </Typography>
        )}
      </Stack>
    </AccountPreviewRoot>
  );
}
