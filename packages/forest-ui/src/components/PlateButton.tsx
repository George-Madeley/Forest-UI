import { useCallback, useEffect, useMemo, useRef } from "react";

import Card from "@mui/material/Card";
import CardActionArea, {
  CardActionAreaProps,
} from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import { useTheme } from "@mui/material/styles";

import getMesh, { MeshColor } from "../styles/mesh";
import { Icon } from "../types";

/**
 * Plate button props
 */
interface PlateButtonProps extends CardActionAreaProps {
  /**
   * Icon for the plate button
   */
  Icon: Icon;
  /**
   * Seed for the background mesh. If undefined, the mesh will be random every
   * re-render. If set, the background mesh will be constant every re-render
   */
  seed?: number;
  /**
   * Color for the mesh. Defaults to "primary"
   */
  color?: MeshColor;
}

/**
 * Plate button component
 */
export default function PlateButton(props: PlateButtonProps) {
  const { Icon, seed, color, ...cardActionAreaProps } = props;

  const iconSize = 250;
  const cardHeight = 200;

  const theme = useTheme();

  const iconRef = useRef<SVGSVGElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  /**
   * Ensures the Icon remains to scale with the plate button as the plate button
   * changes size
   */
  const handleIconResize = useCallback(() => {
    if (iconRef.current && cardRef.current) {
      const factor = cardRef.current.clientHeight / cardHeight;
      iconRef.current.style.fontSize = `${iconSize * factor}px`;
    }
  }, []);

  /**
   * This subscribes the function responsible for scaling the icon size wit the
   * resize observer
   */
  useEffect(() => {
    if (iconRef.current && cardRef.current) {
      iconRef.current.style.fontSize = `${iconSize}px`;
      const resizeObserver = new ResizeObserver(handleIconResize);
      resizeObserver.observe(cardRef.current);
    }
  }, [handleIconResize]);

  /**
   * Gets and memories the mesh styling
   */
  const style = useMemo(() => {
    return getMesh(
      theme,
      // eslint-disable-next-line react-hooks/purity
      seed ?? Math.random(),
      props.disabled ? "disabled" : color
    );
  }, [color, props.disabled, seed, theme]);

  return (
    <Card
      ref={cardRef}
      sx={{
        borderRadius: 1,
        aspectRatio: 3 / 2,
      }}
    >
      <CardActionArea
        {...cardActionAreaProps}
        sx={{ pt: "16px", position: "relative", height: "100%", ...style }}
      >
        <CardContent>{props.children}</CardContent>
        <Icon
          ref={iconRef}
          sx={{
            position: "absolute",
            top: 20,
            left: "20%",
            opacity: 0.2,
            color: "#fff",
          }}
        />
      </CardActionArea>
    </Card>
  );
}
