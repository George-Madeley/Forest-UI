import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { type MarkdownLinks, mdxToMarkdown } from "./mdxToMarkdown.ts";

/** Temporary folder of the current test. */
let temp: string;

beforeEach(() => {
  temp = mkdtempSync(join(tmpdir(), "mdx-to-markdown-"));
  mkdirSync(join(temp, "_examples"));
  writeFileSync(
    join(temp, "_examples", "Demo-usage.tsx"),
    "export const a = 1;\n"
  );
});

afterEach(() => {
  rmSync(temp, { recursive: true, force: true });
});

/** Links as the generator resolves them for a component guide. */
const links: MarkdownLinks = {
  path: "guides/components/Demo.md",
  /** Resolves the two routes these tests link to. */
  resolve: (route) =>
    ({
      "/docs/forest-ui/getting-started/Installation":
        "guides/getting-started/Installation.md",
      "/docs/forest-ui/api/components/Demo": "api/components/Demo.md",
    })[route] ?? null,
};

/** Converts MDX source written to a `content.mdx` in the temp folder. */
function convert(source: string): string {
  /** The page's `content.mdx`. */
  const file = join(temp, "content.mdx");
  writeFileSync(file, source);
  return mdxToMarkdown(file, links);
}

describe("mdxToMarkdown", () => {
  it("drops imports, exports and comments, and keeps markdown", () => {
    expect(
      convert(`import Thing from "~/components/Thing";
import {
  a,
  b,
} from "./item";

export const x = 1;

# Demo

{/* not for readers */}

Some **text** with \`code\`.

- a list
`)
    ).toBe("# Demo\n\nSome **text** with `code`.\n\n- a list");
  });

  it("turns CodePreview into a code block of its ?raw example", () => {
    expect(
      convert(`import usage from "./_examples/Demo-usage?raw";
import Usage from "./_examples/Demo-usage";

<CodePreview code={usage} language="tsx">
  <Usage />
</CodePreview>

<CodePreview code={usage} />
`)
    ).toBe(
      "```tsx\nexport const a = 1;\n```\n\n```tsx\nexport const a = 1;\n```"
    );
  });

  it("turns a ?example import into a code block of its example", () => {
    expect(
      convert(`import Usage from "./_examples/Demo-usage?example";

<Usage />
`)
    ).toBe("```tsx\nexport const a = 1;\n```");
  });

  it("turns CodeBlock into a code block of its ?raw expression or its text", () => {
    expect(
      convert(`import usage from "./_examples/Demo-usage?raw";

<CodeBlock language="typescript">{usage}</CodeBlock>

<CodeBlock language="bash">
  yarn add leaflet
</CodeBlock>
`)
    ).toBe(
      "```typescript\nexport const a = 1;\n```\n\n```bash\nyarn add leaflet\n```"
    );
  });

  it("uses a longer fence than any in the code", () => {
    writeFileSync(join(temp, "_examples", "Fenced.md"), "```ts\nx\n```\n");
    expect(
      convert(`import fenced from "./_examples/Fenced.md?raw";

<CodeBlock language="md">{fenced}</CodeBlock>
`)
    ).toBe("````md\n```ts\nx\n```\n````");
  });

  it("turns Alert into a labelled block quote", () => {
    expect(
      convert(`<Alert severity="warning" title="Careful">
  First line
  with \`code\`.

  Second paragraph.
</Alert>

<Alert>Untitled</Alert>

<Alert title='Be aware of "disabled"'>Quoted</Alert>
`)
    ).toBe(
      '> **Warning: Careful**\n>\n> First line\n> with `code`.\n>\n> Second paragraph.\n\n> **Note**\n>\n> Untitled\n\n> **Note: Be aware of "disabled"**\n>\n> Quoted'
    );
  });

  it("drops headings left without content", () => {
    expect(
      convert(`# Demo

Intro.

## Empty

<SiteOnly>
  <Tiles />
</SiteOnly>

## Parent

### Also empty

## Kept

Text.

## Last
`)
    ).toBe("# Demo\n\nIntro.\n\n## Kept\n\nText.");
  });

  it("drops SiteOnly content", () => {
    expect(
      convert(`Text.

<SiteOnly>
  <IconList />
</SiteOnly>
`)
    ).toBe("Text.");
  });

  it("drops MuiEnhancedChip and DocsSeeMore", () => {
    expect(
      convert(`# Demo

<MuiEnhancedChip
  componentName="Demo"
  overridePath="/components/Demo/demoOverrides"
/>

Text.

<DocsSeeMore href="/docs/forest-ui/components/Demo" />
`)
    ).toBe("# Demo\n\nText.");
  });

  it("points docs links at the generated files, even when they wrap", () => {
    expect(
      convert(`See [the
installation guide](/docs/forest-ui/getting-started/Installation#submodules) and
[Demo](/docs/forest-ui/api/components/Demo#Demo).
`)
    ).toBe(
      "See [the\ninstallation guide](../getting-started/Installation.md) and\n[Demo](../../api/components/Demo.md)."
    );
  });

  it("keeps the text of links to pages without a markdown file, and other links", () => {
    expect(
      convert(
        "See [App](/docs/forest-ui/modules/app#app-session) and [MUI](https://mui.com).\n"
      )
    ).toBe("See App and [MUI](https://mui.com).");
  });

  it("keeps absolute link targets as they are, with their hash", () => {
    const file = join(temp, "content.mdx");
    writeFileSync(
      file,
      "See [the guide](/docs/forest-ui/getting-started/Installation#submodules).\n"
    );
    expect(mdxToMarkdown(file, { path: "", resolve: (route) => route })).toBe(
      "See [the guide](/docs/forest-ui/getting-started/Installation#submodules)."
    );
  });

  it("leaves code blocks untouched", () => {
    expect(
      convert(
        '```tsx\nimport x from "y";\n<Unknown />\n[a](/docs/forest-ui/x)\n```\n'
      )
    ).toBe(
      '```tsx\nimport x from "y";\n<Unknown />\n[a](/docs/forest-ui/x)\n```'
    );
  });

  it("fails on a component without a markdown mapping", () => {
    expect(() => convert("<Unknown />\n")).toThrow(
      "<Unknown> has no markdown mapping"
    );
  });

  it("fails on inline JSX", () => {
    expect(() => convert("Text with <Code>x</Code> inline.\n")).toThrow(
      "inline JSX isn't supported"
    );
  });

  it("allows JSX-like text in inline code that wraps onto the next line", () => {
    expect(convert("Takes a `Record<string,\nstring>` of values.\n")).toBe(
      "Takes a `Record<string,\nstring>` of values."
    );
  });

  it("allows JSX-like text inside inline code", () => {
    expect(convert("Wrap it in `<AppProvider>` first.\n")).toBe(
      "Wrap it in `<AppProvider>` first."
    );
  });

  it("fails on an unclosed component", () => {
    expect(() => convert("<Alert>\n  never closed\n")).toThrow(
      "<Alert> is never closed"
    );
  });

  it("fails on code that isn't a ?raw import", () => {
    expect(() => convert("<CodePreview code={example} />\n")).toThrow(
      "{example} isn't a ?raw import"
    );
    expect(() =>
      convert(`import missing from "./_examples/Missing?raw";\n`)
    ).toThrow("can't resolve ./_examples/Missing?raw");
  });
});
