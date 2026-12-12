import { ESLint } from "eslint";
import { describe, expect, it } from "vitest";

import forestEslint from "./index.ts";

/**
 * Lints a snippet with the shared config.
 *
 * @param code - The source.
 * @param config - The config to use.
 * @returns The rule ids reported.
 */
async function lint(code: string, config = forestEslint()): Promise<string[]> {
  /** ESLint with only the given config. */
  const eslint = new ESLint({
    cwd: import.meta.dirname,
    overrideConfigFile: true,
    overrideConfig: config,
  });
  const [result] = await eslint.lintText(code, { filePath: "src/a.tsx" });
  return result.messages.map(({ ruleId }) => ruleId ?? "parse");
}

describe("forestEslint", () => {
  it("bans barrel imports and the overrides helpers", async () => {
    expect(
      await lint(`import { useNoti } from "@forest/ui/hooks";
import { Button } from "@mui/material";

export const a = [Button, useNoti, Object.explicitKeys({}), "a".toTitleCase()];
`)
    ).toEqual([
      "no-restricted-imports",
      "no-restricted-imports",
      "no-restricted-properties",
      "no-restricted-properties",
    ]);
  });

  it("allows deep imports", async () => {
    expect(
      await lint(`import useNoti from "@forest/ui/hooks/useNoti";
import Button from "@mui/material/Button";

export const a = [Button, useNoti];
`)
    ).toEqual([]);
  });

  it("adds the app's own bans and ignores", async () => {
    /** A config banning a generated folder. */
    const config = forestEslint({
      restrictedImports: [{ regex: "^~/gen/" }],
      ignores: ["legacy/"],
    });
    expect(
      await lint(`import a from "~/gen/a";\n\nexport default a;\n`, config)
    ).toEqual(["no-restricted-imports"]);
    expect(config[0].ignores).toContain("legacy/");
  });
});
