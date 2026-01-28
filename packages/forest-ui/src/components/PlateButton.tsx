import Button, { buttonClasses, ButtonProps } from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { svgIconClasses } from "@mui/material/SvgIcon";

import getMesh from "../styles/getMesh";

/**
 * Plate button props
 */
interface PlateButtonProps extends Omit<ButtonProps, "color"> {
  /**
   * Seed for the background mesh. If undefined, the mesh will be random every
   * re-render. If set, the background mesh will be constant every re-render
   */
  seed?: number;
  color: Exclude<ButtonProps["color"], "inherit">;
}

export default function PlateButton(props: PlateButtonProps) {
  // eslint-disable-next-line react-hooks/purity
  const { seed = Math.random(), ...buttonProps } = props;

  return (
    <Button
      {...buttonProps}
      loadingIndicator={<CircularProgress color="inherit" size={50} />}
      sx={{
        position: "relative",
        aspectRatio: 3 / 2,
        overflow: "hidden",
        maxWidth: "100%",
        ...getMesh(
          (theme) => theme.palette[props.color ?? "primary"].light,
          [
            (theme) => theme.palette[props.color ?? "primary"].main,
            (theme) => theme.palette[props.color ?? "primary"].dark,
          ],
          seed
        ),
        color: (theme) => theme.palette[props.color ?? "primary"].contrastText,
        justifyContent: "start",
        fontSize: { xs: "140%", sm: "160%", md: "180%" },
        [`&.${buttonClasses.disabled}`]: {
          ...getMesh(
            (theme) => theme.palette.text.disabled,
            [(theme) => theme.palette.text.disabled],
            seed
          ),
        },
        [`&:hover`]: {
          ...getMesh(
            (theme) => theme.palette[props.color ?? "primary"].main,
            [
              (theme) => theme.palette[props.color ?? "primary"].main,
              (theme) => theme.palette[props.color ?? "primary"].dark,
            ],
            seed
          ),
          color: (theme) =>
            theme.palette[props.color ?? "primary"].contrastText,
        },
        [`& .${buttonClasses.icon}`]: {
          position: "absolute",
          bottom: "-50%",
          right: "-10%",
          opacity: 0.2,
          color: (theme) =>
            theme.palette[props.color ?? "primary"].contrastText,
          width: "90%",
          [`& .${svgIconClasses.root}, .svg-inline--fa`]: {
            width: "100%",
            aspectRatio: 1,
            height: "unset",
          },
        },
        [`&.${buttonClasses.disabled}`]: {
          background: "unset",
          [`& .${buttonClasses.icon}`]: {
            opacity: 0.1,
          },
        },
        ...buttonProps.sx,
      }}
      variant="contained"
    />
  );
}
