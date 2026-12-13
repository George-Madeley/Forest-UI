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

describe("the store's field checks", () => {
  it("warns once of a field missing from the definitions, or on another page", () => {
    /** The console's warnings. */
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    /** The store. */
    const store = createFormSeverityStore();

    store.registerField("ssid", { id: "ssid", label: "SSID", pathname: "/" });
    store.registerField("users.0.name", { id: "u", pathname: "/lan" });
    expect(warn).not.toHaveBeenCalled();
    store.setDefinitions({
      "users.*.name": { label: "User", route: "/users" },
    });
    store.registerField("ssid", { id: "ssid", label: "SSID", pathname: "/" });

    expect(warn.mock.calls).toEqual([
      ["@forest/form: \"ssid\" isn't in the form's field definitions"],
      [
        '@forest/form: "users.0.name" renders on /lan, but its definition\'s route is /users',
      ],
    ]);
    expect(store.getDefinition("users.3.name")?.label).toBe("User");
    store.setDefinitions(undefined);
    store.registerField("other", { id: "other" });
    expect(warn).toHaveBeenCalledTimes(2);
    warn.mockRestore();
  });

  it("throws for a strict field, and leaves labels it can't compare", () => {
    /** The store. */
    const store = createFormSeverityStore();
    store.setDefinitions({ ssid: { label: "SSID" } });

    expect(() =>
      store.registerField("ssid", { id: "ssid", label: "Name", strict: true })
    ).toThrow('@forest/form: "ssid" is labelled "Name"');
    expect(() =>
      store.registerField("ssid", { id: "ssid", label: null, strict: true })
    ).not.toThrow();
  });
});

describe("the store's seed", () => {
  it("fills in fields without an entry, once, and tells subscribers later", async () => {
    /** The store. */
    const store = createFormSeverityStore();
    /** The subscriber. */
    const listener = vi.fn();
    store.subscribe(listener);
    store.set("ssid", { severity: "info", message: "Mine" });

    store.seed([
      ["ssid", { severity: "warning", message: "Default" }],
      ["channel", { severity: "info", message: "Auto" }],
    ]);
    expect(store.get("ssid")?.message).toBe("Mine");
    expect(store.get("channel")?.message).toBe("Auto");
    expect(listener).toHaveBeenCalledTimes(1);
    await Promise.resolve();
    expect(listener).toHaveBeenCalledTimes(2);
    store.clear();
    store.seed([["channel", { severity: "info", message: "Auto" }]]);

    expect(store.get("channel")).toBeUndefined();
  });
});
