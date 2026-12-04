/**
 * @packageDocumentation
 *
 * PreToolUse hook: blocks edits to the vendored forest-ui submodule.
 */
import {
  forestUiRoot,
  protectedEditReason,
  readHookInput,
} from "./lib/index.ts";

const input = readHookInput();
const filePath = input.tool_input?.file_path ?? input.tool_input?.notebook_path;
const pluginRoot = process.env.CLAUDE_PLUGIN_ROOT;
const projectDir = process.env.CLAUDE_PROJECT_DIR ?? input.cwd;

if (filePath && pluginRoot && projectDir) {
  const reason = protectedEditReason(
    filePath,
    projectDir,
    forestUiRoot(pluginRoot)
  );
  if (reason) {
    console.error(`Blocked: ${reason}`);
    process.exit(2);
  }
}
