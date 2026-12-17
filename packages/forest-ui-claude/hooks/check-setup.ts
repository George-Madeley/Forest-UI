/**
 * @packageDocumentation
 *
 * SessionStart hook: reminds Claude to look up the forest-ui libraries before
 * writing UI, and warns when the project's peer dependencies don't match them,
 * or the plugin's API reference is missing or stale.
 */
import {
  checkPeers,
  checkReferences,
  locateForestUi,
  readHookInput,
} from "./lib/index.ts";

const input = readHookInput();
const pluginRoot = process.env.CLAUDE_PLUGIN_ROOT;
const projectDir = process.env.CLAUDE_PROJECT_DIR ?? input.cwd;
const install = projectDir ? locateForestUi(projectDir) : null;

if (pluginRoot && projectDir && install) {
  const problems = [
    ...checkPeers(projectDir, install),
    ...checkReferences(pluginRoot, install),
  ];
  const packages = Object.keys(install.packages);
  const reminder = `This project uses ${packages.join(", ")}. Before writing new UI code (a component, page, layout, form, dialog, hook or util), check the matching forest-ui plugin skill's reference for an existing one, even if the user didn't name it.`;
  const message = problems.length
    ? `forest-ui plugin:\n- ${problems.join("\n- ")}`
    : null;
  console.log(
    JSON.stringify({
      ...(message && { systemMessage: message }),
      hookSpecificOutput: {
        hookEventName: "SessionStart",
        additionalContext: message ? `${reminder}\n\n${message}` : reminder,
      },
    })
  );
}
