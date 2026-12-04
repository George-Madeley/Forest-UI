/**
 * @packageDocumentation
 *
 * Reads the JSON input Claude Code passes a hook on stdin.
 */
import { readFileSync } from "node:fs";

/**
 * A hook's JSON input, as far as the hooks read it.
 */
export interface HookInput {
  cwd?: string;
  tool_input?: { file_path?: string; notebook_path?: string };
}

/**
 * Reads a hook's JSON input from stdin.
 *
 * @returns The input, or an empty object if it isn't valid JSON.
 */
export function readHookInput(): HookInput {
  try {
    return JSON.parse(readFileSync(0, "utf8"));
  } catch {
    return {};
  }
}
