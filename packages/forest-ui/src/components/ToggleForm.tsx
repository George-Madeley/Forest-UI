import { PropsWithChildren, ReactNode } from "react";

import Collapse from "@mui/material/Collapse";
import Stack, { StackProps } from "@mui/material/Stack";

/**
 * Toggle Form props
 */
export interface ToggleFormProps extends StackProps {
  /**
   * If true, the sub-form will be open
   */
  open: boolean;
  /**
   * The component to show in the header
   */
  header: ReactNode;
}

/**
 * Toggle Form is a collapsible stack of component that can be controlled via
 * the `open` prop. Extending the `<Stack />` component, `<ToggleForm />` allows
 * the developer to hide the children elements based on the entered value of the
 * `header` node. Used for when the developer wants to hide related form items
 * to a toggle on/off input element.
 */
export default function ToggleForm(props: PropsWithChildren<ToggleFormProps>) {
  const { header, open, ...stackProps } = props;
  return (
    <Stack {...stackProps}>
      {header}
      <Collapse in={open} timeout="auto" unmountOnExit>
        <Stack {...stackProps}>{props.children}</Stack>
      </Collapse>
    </Stack>
  );
}
