/**
 * @packageDocumentation
 *
 * PreToolUse hook: blocks edits to the forest-ui submodule or installed `@forest`
 * packages.
 */
import {
  locateForestUi,
  protectedEditReason,
  readHookInput,
} from "./lib/index.ts";

const input = readHookInput();
const filePath = input.tool_input?.file_path ?? input.tool_input?.notebook_path;
const projectDir = process.env.CLAUDE_PROJECT_DIR ?? input.cwd;
const install = projectDir ? locateForestUi(projectDir) : null;

if (filePath && projectDir && install) {
  const reason = protectedEditReason(filePath, projectDir, install);
  if (reason) {
    console.error(`Blocked: ${reason}`);
    process.exit(2);
  }
}
