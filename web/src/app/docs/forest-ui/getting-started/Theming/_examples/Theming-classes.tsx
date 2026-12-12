import PlateButton, {
  plateButtonClasses,
} from "@forest/ui/components/PlateButton";
import Box from "@mui/material/Box";

export default function Plates() {
  return (
    <Box
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: "repeat(2, 1fr)",
        [`& .${plateButtonClasses.root}`]: { minWidth: 0 },
      }}
    >
      <PlateButton classes={{ root: "plate" }}>Devices</PlateButton>
      <PlateButton className="plate">Reports</PlateButton>
    </Box>
  );
}
