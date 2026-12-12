/**
 * A command of a Tauri backend: the `result` it resolves and, when it takes
 * any, its `args`.
 */
export interface TauriCommand {
  /**
   * The command's arguments, by the names of its Rust parameters.
   */
  args?: Record<string, unknown>;
  /**
   * What the command resolves.
   */
  result: unknown;
}

/**
 * The commands of a Tauri backend, by name, as an interface or a type.
 *
 * @example
 * ```ts
 * interface Commands {
 *   usb_connected: { result: boolean };
 *   web_gui_ready: { args: { ip: string }; result: boolean };
 *   list_ports: { args?: { all: boolean }; result: string[] };
 * }
 * ```
 */
export type TauriCommands<C> = Record<keyof C, TauriCommand>;

/**
 * The arguments of {@link TauriBridge.call} after the command: its `args`
 * when it has them (optional when `args` is), else none.
 */
export type TauriCommandArgs<
  C extends TauriCommands<C>,
  K extends keyof C,
> = "args" extends keyof C[K]
  ? C[K] extends { args: infer A }
    ? [args: A]
    : [args?: Exclude<C[K]["args"], undefined>]
  : [];

/**
 * Options of {@link createTauriBridge}.
 */
export interface TauriBridgeOptions<C extends TauriCommands<C>> {
  /**
   * Calls a Rust command: `invoke` from `@tauri-apps/api/core`.
   */
  invoke: (command: string, args?: Record<string, unknown>) => Promise<unknown>;
  /**
   * Whether the page runs inside Tauri: `isTauri` from `@tauri-apps/api/core`.
   */
  isTauri: () => boolean;
  /**
   * What each command resolves when Tauri isn't available or the command
   * throws, e.g. in a plain browser during development. A command left out
   * rejects instead.
   * @default {}
   */
  fallbacks?: { [K in keyof C]?: C[K]["result"] };
  /**
   * Called when a command throws, before its fallback is returned or the
   * error is rethrown.
   */
  onError?: (command: keyof C & string, error: unknown) => void;
}

/**
 * A typed bridge to a Tauri backend, made by {@link createTauriBridge}.
 */
export interface TauriBridge<C extends TauriCommands<C>> {
  /**
   * Whether the page runs inside Tauri, from `isTauri` on every read.
   */
  readonly available: boolean;
  /**
   * Calls a command with its `args`, if it has any.
   *
   * @param command - The command's name.
   * @param args - The command's arguments, required when it has any, unless
   * they are optional.
   * @returns The command's result, or its fallback when Tauri isn't available
   * or the command throws.
   * @throws The command's error, or an `Error` when Tauri isn't available,
   * if the command has no fallback.
   */
  call: <K extends keyof C & string>(
    command: K,
    ...args: TauriCommandArgs<C, K>
  ) => Promise<C[K]["result"]>;
}

/**
 * Creates a typed bridge to a Tauri backend's commands, which degrades to a
 * fallback per command outside Tauri or when a command fails. It doesn't
 * depend on `@tauri-apps/api`: pass its `invoke` and `isTauri`.
 *
 * @example
 * ```ts
 * import { invoke, isTauri } from "@tauri-apps/api/core";
 *
 * const tauri = createTauriBridge<Commands>({
 *   invoke,
 *   isTauri,
 *   fallbacks: { usb_connected: true, web_gui_ready: true },
 * });
 * await tauri.call("usb_connected");
 * await tauri.call("web_gui_ready", { ip });
 * ```
 *
 * @param options - See {@link TauriBridgeOptions}.
 * @returns The bridge.
 */
export function createTauriBridge<C extends TauriCommands<C>>(
  options: TauriBridgeOptions<C>
): TauriBridge<C> {
  /** The backend's functions and the error callback. */
  const { invoke, isTauri, onError } = options;
  /** The commands' fallbacks. */
  const fallbacks: NonNullable<TauriBridgeOptions<C>["fallbacks"]> =
    options.fallbacks ?? {};

  return {
    /**
     * Whether the page runs inside Tauri.
     *
     * @returns `isTauri()`.
     */
    get available() {
      return isTauri();
    },
    /**
     * Calls a command, or resolves its fallback.
     *
     * @param command - The command's name.
     * @param rest - The command's arguments, if it has any.
     * @returns The command's result or fallback.
     */
    async call(command, ...rest) {
      /** The command's result. */
      type Result = C[typeof command]["result"];
      /** The command's arguments, if it has any. */
      const [args] = rest as [Record<string, unknown>?];
      /** Whether the command has a fallback, even an `undefined` one. */
      const hasFallback = Object.hasOwn(fallbacks, command);
      if (!isTauri()) {
        if (hasFallback) return fallbacks[command] as Result;
        throw new Error(`Tauri isn't available to run "${command}"`);
      }
      try {
        return (await invoke(command, args)) as Result;
      } catch (error) {
        onError?.(command, error);
        if (hasFallback) return fallbacks[command] as Result;
        throw error;
      }
    },
  };
}

export default createTauriBridge;
