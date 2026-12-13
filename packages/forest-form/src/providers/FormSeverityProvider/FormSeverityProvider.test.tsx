import { useContext } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderWithProviders, screen } from "../../../tests/utils/render";
import FormSeverityProvider, {
  createFormSeverityStore,
  formSeverityContext,
} from "./FormSeverityProvider";

describe("createFormSeverityStore", () => {
  it("sets, reads and clears entries, telling the subscribers", () => {
    /** The store. */
    const store = createFormSeverityStore();
    /** Records the changes. */
    const listener = vi.fn();
    /** Stops the calls. */
    const unsubscribe = store.subscribe(listener);
    /** A warning. */
    const warning = { severity: "warning", message: "Check it" } as const;

    store.set("ssid", warning);
    store.set("ssid", { ...warning });
    expect(store.get("ssid")).toBe(warning);
    expect([...store.getAll()]).toEqual([["ssid", warning]]);
    store.set("ssid", undefined);
    store.set("other", undefined);
    expect(store.get("ssid")).toBeUndefined();
    store.set("ssid", warning);
    store.clear();
    store.clear();
    expect(store.getAll().size).toBe(0);

    expect(listener).toHaveBeenCalledTimes(4);
    unsubscribe();
    store.set("ssid", warning);
    expect(listener).toHaveBeenCalledTimes(4);
  });

  it("keeps the map of entries until a change", () => {
    /** The store. */
    const store = createFormSeverityStore();
    /** The entries before the change. */
    const before = store.getAll();

    expect(store.getAll()).toBe(before);
    store.set("ssid", { severity: "info" });
    expect(store.getAll()).not.toBe(before);
  });
});

/**
 * Shows whether the store in context is the given one.
 *
 * @param props - The component props.
 * @param props.store - The expected store.
 * @returns The answer.
 */
function StoreCheck({
  store,
}: {
  /** The expected store. */
  store?: ReturnType<typeof createFormSeverityStore>;
}) {
  /** The context's store. */
  const context = useContext(formSeverityContext);
  return <p>{context && (!store || context === store) ? "yes" : "no"}</p>;
}

describe("FormSeverityProvider", () => {
  it("provides a store of its own", () => {
    renderWithProviders(
      <FormSeverityProvider>
        <StoreCheck />
      </FormSeverityProvider>
    );

    expect(screen.getByText("yes")).toBeInTheDocument();
  });

  it("provides the store it is given", () => {
    /** The store. */
    const store = createFormSeverityStore();
    renderWithProviders(
      <FormSeverityProvider store={store}>
        <StoreCheck store={store} />
      </FormSeverityProvider>
    );

    expect(screen.getByText("yes")).toBeInTheDocument();
  });
});
