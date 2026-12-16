"use client";

import useVersionRangeParams from "~/hooks/useVersionRangeParams";

import MigrationPlanner, { MigrationPlannerProps } from "./MigrationPlanner";

/**
 * The migration planner with its versions kept in `?from=` and `?to=`, so a
 * plan can be shared as a link.
 */
export default function MigrationPlannerWithParams(
  props: Omit<MigrationPlannerProps, "range" | "onRangeChange">
) {
  const [range, setRange] = useVersionRangeParams(
    props.steps.map((step) => step.version)
  );
  return <MigrationPlanner {...props} onRangeChange={setRange} range={range} />;
}
