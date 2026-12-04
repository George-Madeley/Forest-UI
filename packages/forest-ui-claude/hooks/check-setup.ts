/**
 * @packageDocumentation
 *
 * SessionStart hook: warns when the project's peer dependencies don't match
 * the forest-ui submodule, or the plugin's API reference is missing or stale.
 */
import {
  checkPeers,
  checkReferences,
  forestUiRoot,
  readHookInput,
} from "./lib/index.ts";

const input = readHookInput();
const pluginRoot = process.env.CLAUDE_PLUGIN_ROOT;
const projectDir = process.env.CLAUDE_PROJECT_DIR ?? input.cwd;

if (pluginRoot && projectDir) {
  const root = forestUiRoot(pluginRoot);
  const problems = [
    ...checkPeers(projectDir, root),
    ...checkReferences(pluginRoot, root),
  ];
  if (problems.length) {
    const message = `forest-ui plugin:\n- ${problems.join("\n- ")}`;
    console.log(
      JSON.stringify({
        systemMessage: message,
        hookSpecificOutput: {
          hookEventName: "SessionStart",
          additionalContext: message,
        },
      })
    );
  }
}
