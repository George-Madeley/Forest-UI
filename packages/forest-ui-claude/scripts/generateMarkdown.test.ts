import { describe, expect, it } from "vitest";

import type { ApiSymbol } from "../../../web/src/types/api.ts";
import { generateMarkdown, type MarkdownGuide } from "./generateMarkdown.ts";

/**
 * @returns A documented export of `@forest/ui` in `module`.
 */
function symbol(module: string, name: string): ApiSymbol {
  return {
    name,
    kind: "component",
    module,
    href: `/docs/forest-ui/api/${module}#${name}`,
    source: `src/${module}.tsx`,
    packageName: "@forest/ui",
    importPath: `@forest/ui/${module}`,
    importName: name,
  };
}

/**
 * @returns A guide at `path`, whose summary links to `link`.
 */
function guide(path: string, title: string, link: string): MarkdownGuide {
  return {
    route: `/docs/forest-ui/${path}`,
    path,
    title,
    content: `# ${title}\n\n${title} uses [Account](${link}).\n`,
  };
}

/** The files generated for two components, an icon module and three guides. */
const files = new Map(
  generateMarkdown(
    "@forest/ui",
    {
      symbols: [
        symbol("components/Account", "Account"),
        symbol("components/Link", "Link"),
        symbol("icons", "ForestIcon"),
      ],
      docs: {
        "/docs/forest-ui/api/components/Account#Account": {
          description: "Shows the signed-in user. More text.",
        },
        "/docs/forest-ui/api/components/Link#Link": { description: "A link." },
        "/docs/forest-ui/api/icons#ForestIcon": { description: "" },
      },
      warnings: new Map(),
    },
    [
      guide("guides/components/Account.md", "Account", "Account.md"),
      guide("guides/fields/Phone.md", "Phone", "../components/Account.md"),
      guide("guides/index.md", "Overview", "components/Account.md"),
    ]
  ).map((file) => [file.path, file.content])
);

describe("generateMarkdown", () => {
  it("names every guide and module by category in the index", () => {
    expect(files.get("index.md")).toContain(
      "- [components](index/guides/components.md): Account.\n" +
        "- [fields](index/guides/fields.md): Phone.\n" +
        "- [other](index/guides/other.md): Overview.\n"
    );
    expect(files.get("index.md")).toContain(
      "- [components](index/api/components.md): Account, Link.\n" +
        "- [other](index/api/other.md): icons.\n"
    );
  });
  it("leaves summaries and exports out of the index", () => {
    expect(files.get("index.md")).not.toContain("signed-in");
    expect(files.get("index.md")).not.toContain("Exports");
  });
  it("summarises each module of a category, with its exports", () => {
    expect(files.get("index/api/components.md")).toBe(
      "# @forest/ui modules: components\n\n" +
        "- [Account](../../api/components/Account.md): Shows the signed-in user.\n" +
        "  Exports: Account.\n" +
        "- [Link](../../api/components/Link.md): A link.\n" +
        "  Exports: Link."
    );
  });
  it("leaves the summary out for a module without a description", () => {
    expect(files.get("index/api/other.md")).toBe(
      "# @forest/ui modules: other\n\n" +
        "- [icons](../../api/icons.md)\n" +
        "  Exports: ForestIcon."
    );
  });
  it("makes the links in a guide's summary relative to its category index", () => {
    for (const category of ["components", "fields", "other"])
      expect(files.get(`index/guides/${category}.md`)).toContain(
        "uses [Account](../../guides/components/Account.md)."
      );
  });
});
