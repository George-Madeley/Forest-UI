import { useContext } from "react";

import dashboardContext from "../contexts/dashboardContext";

export default function useDashboard() {
  const ctx = useContext(dashboardContext);

  if (ctx === undefined)
    throw new Error(
      "`useDashboard` can only be used in a child component of `Dashboard`"
    );

  return ctx;
}
