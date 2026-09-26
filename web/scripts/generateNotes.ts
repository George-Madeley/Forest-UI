import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "fs";
import { join } from "path";
import prettier from "prettier";

/**
 * Represents one section extracted from markdown by H2 heading.
 */
interface MarkdownSection {
  /** Section heading text without markdown hashes. */
  heading: string;
  /** Markdown content for the section, including heading line. */
  content: string;
}

/**
 * Curated list of note directories to include in generated learn content.
 */
const FILES_TO_COPY: string[] = [
  "GM01601 - HTML",
  "GM01602 - CSS",
  "GM01603 - Sass",
  "GM01604 - Website Design Theory",
  "GM01611 - JavaScript",
  "GM01612 - TypeScript",
  "GM01613 - React",
  "GM01614 - Redux",
  "GM01615 - jQuery",
  "GM01616 - Vue",
  "GM01621 - Node",
  "GM01622 - Express",
  "GM01623 - Deploy a Server",
  "GM01624 - Security Infrastructure and Scalability",
  "GM01631 - DevOps",
  "GM01651 - SQL",
  "GM01701 - React Native",
];

/**
 * Converts heading text to snake_case slug.
 *
 * @param text - Heading text.
 * @returns URL/file-safe snake_case slug.
 */
function toSnakeCase(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s-]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

/**
 * Rewrites markdown image paths to public generated location.
 *
 * @param content - Raw markdown content.
 * @param code - Note code (e.g., gm01601).
 * @returns Markdown with rewritten image paths.
 */
function renameMarkdownImages(content: string, code: string): string {
  const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
  return content.replace(imageRegex, (_, altText, imagePath) => {
    const filename = imagePath.split("/").pop();
    return `![${altText}](/gen/${code}/${filename})`;
  });
}

/**
 * Removes explicit width/height metadata tags from markdown images.
 *
 * @param text - Markdown content.
 * @returns Cleaned markdown.
 */
function removeWidthHeight(text: string): string {
  return text.replaceAll(/\{width=".*in"\s*height=".*in"\}/gi, "");
}

/**
 * Reduces heading levels by one for sectionized markdown output.
 *
 * @param content - Markdown content.
 * @returns Content with heading levels shifted up.
 */
function adjustHeadingLevels(content: string): string {
  const lines = content.split("\n");
  return lines
    .map((line) => {
      const headingMatch = line.match(/^(#{1,6})\s+(.*)/);
      if (!headingMatch) return line;

      const hashes = headingMatch[1];
      const headingText = headingMatch[2];
      return hashes.length > 1 ? `${hashes.slice(1)} ${headingText}` : line;
    })
    .join("\n");
}

/**
 * Splits markdown into sections by H2 headings while skipping a "### contents"
 * table-of-contents block.
 *
 * @param content - Raw markdown.
 * @returns Ordered markdown sections.
 */
function splitMarkdownByH2(content: string): MarkdownSection[] {
  const lines = content.split("\n");
  const sections: MarkdownSection[] = [];
  let currentSection: MarkdownSection | null = null;
  const preamble: string[] = [];
  let inTableOfContents = false;

  for (const line of lines) {
    if (
      line.trim().startsWith("#") &&
      line.trim().toLowerCase() !== "### contents"
    ) {
      inTableOfContents = false;
    } else if (line.trim().toLowerCase() === "### contents") {
      inTableOfContents = true;
    }

    if (inTableOfContents) continue;

    if (line.trim().startsWith("## ") && !line.trim().startsWith("### ")) {
      if (currentSection) sections.push(currentSection);

      const heading = line.replace(/^##\s+/, "").trim();
      currentSection = {
        heading,
        content: `${line}\n`,
      };
    } else if (currentSection) {
      currentSection.content += `${line}\n`;
    } else {
      preamble.push(line);
    }
  }

  if (currentSection) sections.push(currentSection);

  if (preamble.length > 0 && preamble.some((line) => line.trim() !== "")) {
    sections.unshift({
      heading: "Introduction",
      content: preamble.join("\n"),
    });
  }

  return sections;
}

/**
 * Copies note images into public/gen/<code>.
 *
 * @param docsDir - Source docs root.
 * @param publicGenDir - Output public/gen root.
 * @param noteDir - Note directory name.
 * @param code - Note code.
 */
function copyImages(
  docsDir: string,
  publicGenDir: string,
  noteDir: string,
  code: string
): void {
  const sourceDirPath = join(docsDir, noteDir, "media");
  const targetImagesDir = join(publicGenDir, code);

  if (!existsSync(sourceDirPath)) return;

  if (existsSync(targetImagesDir)) {
    rmSync(targetImagesDir, { recursive: true, force: true });
  }
  mkdirSync(targetImagesDir, { recursive: true });

  readdirSync(sourceDirPath).forEach((file) => {
    const filePath = join(sourceDirPath, file);
    if (statSync(filePath).isFile()) {
      cpSync(filePath, join(targetImagesDir, file));
    }
  });
}

/**
 * Copies the notes content license file into generated output.
 *
 * @param notesDir - Notes source root.
 * @param learnGenDir - learn output directory.
 */
function copyLicense(notesDir: string, learnGenDir: string): void {
  const licensePath = join(notesDir, "LICENSE.CC-BY-4.0");
  if (existsSync(licensePath)) {
    cpSync(licensePath, join(learnGenDir, "LICENSE.CC-BY-4.0"));
  }
}

/**
 * Generates learn markdown pages/navigation from imported notes content.
 *
 * @param appRoot - Absolute app root.
 * @param workspaceRoot - Absolute workspace root (parent of app root).
 */
export async function generateLearnNotes(
  appRoot: string,
  workspaceRoot: string
): Promise<void> {
  const learnGenDir = join(appRoot, "src", "gen", "learn");
  const notesDir = join(workspaceRoot, "imports", "notes");
  const docsDir = join(notesDir, "docs");
  const publicGenDir = join(appRoot, "public", "gen");

  if (existsSync(learnGenDir))
    rmSync(learnGenDir, { recursive: true, force: true });
  mkdirSync(learnGenDir, { recursive: true });

  if (!existsSync(publicGenDir)) mkdirSync(publicGenDir, { recursive: true });

  const notes = readdirSync(docsDir);

  const exports = await Promise.all(
    notes
      .filter(
        (file) =>
          statSync(join(docsDir, file)).isDirectory() &&
          FILES_TO_COPY.includes(file)
      )
      .map(async (noteDir) => {
        const code = noteDir.slice(0, 7).toLowerCase();
        const title = noteDir.slice(9).trim();
        const outDir = join(learnGenDir, code);

        if (existsSync(outDir))
          rmSync(outDir, { recursive: true, force: true });
        mkdirSync(outDir, { recursive: true });

        const mdFile = join(docsDir, noteDir, `${noteDir}.md`);
        if (!existsSync(mdFile)) return null;

        copyImages(docsDir, publicGenDir, noteDir, code);

        let content = readFileSync(mdFile, "utf-8");
        content = renameMarkdownImages(content, code);

        const sections = splitMarkdownByH2(content);

        if (sections.length === 0) {
          writeFileSync(join(outDir, `${code}.md`), content, "utf-8");
        } else {
          sections.forEach((section) => {
            let adjustedContent = adjustHeadingLevels(section.content);
            adjustedContent = removeWidthHeight(adjustedContent);

            const sectionName = toSnakeCase(section.heading);
            const filename = `${code}.${sectionName}.md`;
            writeFileSync(
              join(outDir, filename),
              `${adjustedContent.trim()}\n`,
              "utf-8"
            );
          });
        }

        const sectionsNoIntro = sections.filter(
          (s) => s.heading !== "Introduction"
        );
        const firstSection = sectionsNoIntro.at(0);

        const navItem =
          sectionsNoIntro.length <= 1 && firstSection
            ? {
                href: `/learn/${code}/${toSnakeCase(firstSection.heading)}`,
                title,
              }
            : {
                href: `/learn/${code}`,
                title,
                children: sectionsNoIntro.map((section) => ({
                  href: `/learn/${code}/${toSnakeCase(section.heading)}`,
                  title: section.heading,
                })),
              };

        const itemFileContents = await prettier.format(
          `import { NavigationItem } from "@forest/ui/types/navigation";\n\nexport const ${code}NavItem: NavigationItem = ${JSON.stringify(navItem)};`,
          { parser: "babel-ts" }
        );

        writeFileSync(join(outDir, "item.tsx"), itemFileContents, "utf-8");
        console.log(`✅ Completed: ${noteDir} -> ${code}`);

        return `export * from "./${code}/item";`;
      })
  );

  const indexContents = await prettier.format(
    exports.filter((item): item is string => item !== null).join("\n"),
    { parser: "babel-ts" }
  );

  writeFileSync(join(learnGenDir, "index.ts"), indexContents, "utf-8");
  copyLicense(notesDir, learnGenDir);

  console.log("✅ Notes and images copied successfully!");
}
