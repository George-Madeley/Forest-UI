import CircleIcon from "@mui/icons-material/Circle";
import ListItem, { ListItemProps } from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";

export default function MarkdownBulletListItem(props: ListItemProps) {
  return (
    <ListItem {...props} sx={{ alignItems: "start", ...props.sx }}>
      <ListItemIcon sx={{ minWidth: "0.5rem", pr: "0.5rem", pt: "0.5rem" }}>
        <CircleIcon sx={{ height: "unset", aspectRatio: 1, width: "0.5rem" }} />
      </ListItemIcon>
      {props.children}
    </ListItem>
  );
}
