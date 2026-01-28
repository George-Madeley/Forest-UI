import ResponsiveButton from "@forest-ui/components/ResponsiveButton";
import KeyboardCommandKeyIcon from "@mui/icons-material/KeyboardCommandKey";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <ResponsiveButton
        breakpoint="sm"
        icon={<KeyboardCommandKeyIcon />}
        tooltipProps={{
          placement: "top",
        }}
      >
        Responsive
      </ResponsiveButton>
    </Demo>
  );
}
