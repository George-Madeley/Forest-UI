import { Control } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

import {
  createFormSeverityStore,
  getFormSeverityStore,
} from "./formSeverityStore";

describe("createFormSeverityStore", () => {
  it("tells its subscribers of changes, not of repeats", () => {
    /** The store. */
    const store = createFormSeverityStore();
    /** The subscriber. */
    const listener = vi.fn();
    /** Stops the calls. */
    const unsubscribe = store.subscribe(listener);

    store.set("ssid", { severity: "warning", message: "Hidden" });
    /** The entry after the change. */
    const entry = store.get("ssid");
    store.set("ssid", { severity: "warning", message: "Hidden" });
    expect(listener).toHaveBeenCalledTimes(1);
    expect(store.get("ssid")).toBe(entry);
    store.set("ssid", undefined);
    store.clear();
    expect(listener).toHaveBeenCalledTimes(2);
    unsubscribe();
    store.set("ssid", { severity: "info" });

    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("gives each field its most severe entry, manual winning a tie", () => {
    /** The store. */
    const store = createFormSeverityStore();

    store.replace(
      "info",
      new Map([
        ["ssid", { severity: "info", message: "Hidden" }],
        ["channel", { severity: "info", message: "Auto" }],
      ])
    );
    store.replace(
      "warning",
      new Map([["channel", { severity: "warning", message: "Not in the US" }]])
    );
    store.set("ssid", { severity: "info", message: "Mine" });
    expect(store.get("ssid")?.message).toBe("Mine");
    expect(store.get("channel")?.message).toBe("Not in the US");
    store.set("channel", { severity: "success" });
    expect(store.get("channel")?.severity).toBe("warning");
    store.clear("warning");
    expect(store.get("channel")?.message).toBe("Auto");

    store.clear();
    expect(store.get("ssid")?.message).toBe("Hidden");
  });

  it("skips a replace that changes nothing", () => {
    /** The store. */
    const store = createFormSeverityStore();
    /** The subscriber. */
    const listener = vi.fn();
    store.subscribe(listener);

    store.replace("info", new Map([["ssid", { severity: "info" }]]));
    store.replace("info", new Map([["ssid", { severity: "info" }]]));
    store.clear("success");

    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("keeps the fields that registered", () => {
    /** The store. */
    const store = createFormSeverityStore();

    store.registerField("ssid", { id: "ssid", label: "SSID" });

    expect(store.getField("ssid")).toEqual({ id: "ssid", label: "SSID" });
    expect(store.getField("channel")).toBeUndefined();
  });
});

describe("getFormSeverityStore", () => {
  it("gives each control a store of its own", () => {
    /** A form's control. */
    const control = {} as Control;
    /** Another form's. */
    const other = {} as Control;

    expect(getFormSeverityStore(control)).toBe(getFormSeverityStore(control));
    expect(getFormSeverityStore(other)).not.toBe(getFormSeverityStore(control));
  });
});
