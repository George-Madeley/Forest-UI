import { readFileSync } from "node:fs";

/**
 * The part of a Claude Code `PreToolUse`/`PostToolUse` payload the hooks read.
 */
export interface HookInput {
  tool_name?: string;
  tool_input?: {
    file_path?: string;
    notebook_path?: string;
  };
}

/**
 * Reads the hook payload from stdin.
 * @returns The parsed payload.
 */
export function readHookInput(): HookInput {
  return JSON.parse(readFileSync(0, "utf8")) as HookInput;
}

/**
 * The repository root, which Claude Code passes to hooks.
 * @returns The absolute path of the project.
 */
export function projectRoot(): string {
  return process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
}
