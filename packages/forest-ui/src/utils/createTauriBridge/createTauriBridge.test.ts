import { describe, expect, expectTypeOf, it, vi } from "vitest";

import createTauriBridge, {
  TauriBridgeOptions,
  TauriCommandArgs,
} from "./createTauriBridge";

/** The commands under test. */
interface Commands {
  /** Has no args. */
  usb_connected: {
    /** Whether a cable is plugged in. */
    result: boolean;
  };
  /** Has args. */
  web_gui_ready: {
    /** The device. */
    args: {
      /** Its address. */
      ip: string;
    };
    /** Whether its GUI is up. */
    result: boolean;
  };
  /** Has optional args. */
  list_ports: {
    /** The filter. */
    args?: {
      /** Whether to list ports in use too. */
      all: boolean;
    };
    /** The ports' names. */
    result: string[];
  };
  /** Has no fallback. */
  find_device: {
    /** Its address, if found. */
    result: string | null;
  };
}

/**
 * Says the page runs inside Tauri.
 *
 * @returns True.
 */
const inside = () => true;

/**
 * Says the page runs outside Tauri.
 *
 * @returns False.
 */
const outside = () => false;

/**
 * Creates an `invoke` that rejects.
 *
 * @param error - The rejection.
 * @returns The mock.
 */
const rejecting = (error: Error) => vi.fn(() => Promise.reject(error));

/**
 * Creates a bridge with a mock `invoke`.
 *
 * @param options - Options to replace.
 * @returns The bridge and its `invoke`.
 */
function setup(options: Partial<TauriBridgeOptions<Commands>> = {}) {
  /** Resolves every command with `false`. */
  const invoke = vi.fn(async () => false);
  /** The bridge under test. */
  const tauri = createTauriBridge<Commands>({
    invoke,
    isTauri: inside,
    fallbacks: { usb_connected: true, web_gui_ready: true },
    ...options,
  });
  return { invoke, tauri };
}

describe("createTauriBridge", () => {
  it("invokes the command when Tauri is available", async () => {
    /** The bridge and its `invoke`. */
    const { invoke, tauri } = setup();

    expect(tauri.available).toBe(true);
    await expect(tauri.call("usb_connected")).resolves.toBe(false);
    expect(invoke).toHaveBeenCalledWith("usb_connected", undefined);
  });

  it("passes the command's args", async () => {
    /** The bridge and its `invoke`. */
    const { invoke, tauri } = setup();

    await tauri.call("web_gui_ready", { ip: "10.0.0.2" });
    expect(invoke).toHaveBeenCalledWith("web_gui_ready", { ip: "10.0.0.2" });
  });

  it("returns the fallback without invoking outside Tauri", async () => {
    /** The bridge and its `invoke`. */
    const { invoke, tauri } = setup({ isTauri: outside });

    expect(tauri.available).toBe(false);
    await expect(tauri.call("usb_connected")).resolves.toBe(true);
    expect(invoke).not.toHaveBeenCalled();
  });

  it("returns the fallback and reports the error when the command throws", async () => {
    /** The command's error. */
    const error = new Error("no device");
    /** Error callback. */
    const onError = vi.fn();
    /** The bridge. */
    const { tauri } = setup({ invoke: rejecting(error), onError });

    await expect(tauri.call("web_gui_ready", { ip: "x" })).resolves.toBe(true);
    expect(onError).toHaveBeenCalledWith("web_gui_ready", error);
  });

  it("rejects without a fallback", async () => {
    /** The command's error. */
    const error = new Error("no device");

    await expect(
      setup({ isTauri: outside }).tauri.call("find_device")
    ).rejects.toThrow('Tauri isn\'t available to run "find_device"');
    await expect(
      setup({ invoke: rejecting(error) }).tauri.call("find_device")
    ).rejects.toBe(error);
  });

  it("uses a fallback of `null`", async () => {
    /** The bridge. */
    const { tauri } = setup({
      isTauri: outside,
      fallbacks: { find_device: null },
    });

    await expect(tauri.call("find_device")).resolves.toBeNull();
  });

  it("types the args of each command", async () => {
    /** The bridge. */
    const { tauri } = setup({ isTauri: outside });

    // @ts-expect-error: `web_gui_ready` needs its args.
    await tauri.call("web_gui_ready");
    // @ts-expect-error: `usb_connected` takes no args.
    await tauri.call("usb_connected", { ip: "x" });
    // @ts-expect-error: the args are typed.
    await tauri.call("web_gui_ready", { ip: 1 });
    expectTypeOf<TauriCommandArgs<Commands, "list_ports">>().toEqualTypeOf<
      [args?: { all: boolean }]
    >();
  });
});
