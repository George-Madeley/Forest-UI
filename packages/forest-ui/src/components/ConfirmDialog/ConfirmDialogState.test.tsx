import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import ConfirmDialogState, { ConfirmContentProps } from "./ConfirmDialogState";

/**
 * A counter rendered from the state.
 *
 * @param props - The state and its setter.
 * @param props.state - The count.
 * @param props.setState - Changes the count.
 * @returns A button showing the count.
 */
const counter = ({ state, setState }: ConfirmContentProps<number>) => (
  <button onClick={() => setState((count) => count + 1)} type="button">
    Count {state}
  </button>
);

describe("ConfirmDialogState", () => {
  it("renders its content from the initial state", () => {
    renderWithProviders(
      <ConfirmDialogState initialState={2} onChange={vi.fn()}>
        {counter}
      </ConfirmDialogState>
    );

    expect(screen.getByRole("button")).toHaveTextContent("Count 2");
  });

  it("re-renders and reports each change", async () => {
    /** Receives the state. */
    const onChange = vi.fn();
    renderWithProviders(
      <ConfirmDialogState initialState={0} onChange={onChange}>
        {counter}
      </ConfirmDialogState>
    );

    await userEvent.click(screen.getByRole("button"));

    expect(screen.getByRole("button")).toHaveTextContent("Count 1");
    expect(onChange.mock.calls).toEqual([[0], [1]]);
  });

  it("has no accessibility violations", async () => {
    renderWithProviders(
      <ConfirmDialogState initialState={0} onChange={vi.fn()}>
        {counter}
      </ConfirmDialogState>
    );

    await expectNoA11yViolations();
  });
});
