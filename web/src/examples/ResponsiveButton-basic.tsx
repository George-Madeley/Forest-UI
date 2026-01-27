import ResponsiveButton from "@forest-ui/components/ResponsiveButton";
import KeyboardCommandKeyIcon from "@mui/icons-material/KeyboardCommandKey";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <ResponsiveButton
        icon={<KeyboardCommandKeyIcon />}
        breakpoint="sm"
        tooltipProps={{
          placement: "top",
        }}
      >
        Responsive
      </ResponsiveButton>
    </Demo>
  );
}
