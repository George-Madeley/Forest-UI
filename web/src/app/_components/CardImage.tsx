import Card, { CardProps } from "@mui/material/Card";
import Box from "@mui/material/Box";

interface CardImageProps extends CardProps {
  overlay?: string;
  bgImage?: string;
}

export default function CardImage({
  sx,
  children,
  overlay,
  bgImage,
  ...cardProps
}: CardImageProps) {
  return (
    <Card
      role="img"
      rel="noopener noreferrer"
      aria-label="graphics card"
      elevation={0}
      sx={{
        bgcolor: "background.default",
        borderRadius: { xs: 6, sm: 8, md: 10 },
        ...(bgImage && {
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }),

        ...(overlay && {
          position: "relative",
          "&:before": {
            content: `' '`,
            position: "absolute",
            width: 1,
            height: 1,
            top: 0,
            left: 0,
            background: overlay,
          },
        }),
        ...sx,
      }}
      {...cardProps}
    >
      {overlay ? (
        <Box sx={{ position: "relative", height: 1 }}>{children}</Box>
      ) : (
        children
      )}
    </Card>
  );
}
