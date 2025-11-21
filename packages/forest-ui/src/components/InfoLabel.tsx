import { PropsWithChildren } from "react";

import InfoLabelAlert from "./InfoLabelAlert";
import InfoLabelNoti from "./InfoLabelNoti";
import { InfoLabelProps } from "./InfoLabelStructure";
import InfoLabelTooltip from "./InfoLabelTooltip";

/**
 * A container for React components which provides a label and info button for
 * the passed in children.
 *
 * Relies on the Noti system to fire the notification
 */
export default function InfoLabel(props: PropsWithChildren<InfoLabelProps>) {
  const variant = props.variant ?? "alert";

  switch (variant) {
    case "alert":
      return <InfoLabelAlert {...props} />;
    case "noti":
      return <InfoLabelNoti {...props} />;
    case "tooltip":
      return <InfoLabelTooltip {...props} />;
  }
}
