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
import { dirname, join } from "path";
import prettier from "prettier";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const genDir = join(__dirname, "..", "src", "gen", "learn");
const notesDir = join(__dirname, "..", "..", "imports", "notes");
const docsDir = join(notesDir, "docs");
const pubDir = join(__dirname, "..", "public", "gen");

const filesToCopy: string[] = [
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

function createLearnDir() {
  if (existsSync(genDir)) rmSync(genDir, { recursive: true, force: true });
  mkdirSync(genDir, { recursive: true });
}

function createPublicImagesDir() {
  if (!existsSync(pubDir)) {
    mkdirSync(pubDir, { recursive: true });
  }
}

function copyLicense() {
  const licensePath = join(notesDir, "LICENSE.CC-BY-4.0");
  if (existsSync(licensePath)) {
    cpSync(licensePath, join(genDir, "LICENSE.CC-BY-4.0"));
  }
}

function copyImages(noteDir: string, code: string) {
  const sourceDirPath = join(docsDir, noteDir, "media");
  const targetImagesDir = join(pubDir, code);

  if (!existsSync(sourceDirPath)) return;

  // Create target directory for this note's images
  if (existsSync(targetImagesDir)) {
    rmSync(targetImagesDir, { recursive: true, force: true });
  }
  mkdirSync(targetImagesDir, { recursive: true });

  // Read all files in the note directory
  const files = readdirSync(sourceDirPath);

  files.forEach((file) => {
    const filePath = join(sourceDirPath, file);
    const stat = statSync(filePath);

    if (stat.isFile()) {
      // Copy image to public/images/[code]/
      cpSync(filePath, join(targetImagesDir, file));
    }
  });
}

function renameMarkdownImages(content: string, code: string): string {
  const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
  return content.replace(imageRegex, (_, altText, imagePath) => {
    const filename = imagePath.split("/").pop();
    return `![${altText}](/gen/${code}/${filename})`;
  });
}

/**
 * Remove the width and height image sizes from the markdown files
 * @param text - The markdown content
 * @returns The markdown content without the image width and height tags
 */
function removeWidthHeight(text: string) {
  return text.replaceAll(/\{width=".*in"\s*height=".*in"\}/gi, "");
}

function toSnakeCase(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "") // Remove special characters except spaces and hyphens
    .replace(/[\s-]+/g, "_") // Replace spaces and hyphens with underscores
    .replace(/^_+|_+$/g, ""); // Remove leading/trailing underscores
}

function adjustHeadingLevels(content: string): string {
  const lines = content.split("\n");
  return lines
    .map((line) => {
      // Match heading lines (starting with one or more #)
      const headingMatch = line.match(/^(#{1,6})\s+(.*)/);
      if (headingMatch) {
        const hashes = headingMatch[1];
        const headingText = headingMatch[2];

        // Reduce heading level by 1 (remove one #)
        // H2 (##) becomes H1 (#), H3 (###) becomes H2 (##), etc.
        const newLine =
          hashes.length > 1 ? `${hashes.slice(1)} ${headingText}` : line;
        return newLine;
      }
      return line;
    })
    .join("\n");
}

interface MarkdownSection {
  heading: string;
  content: string;
}

function splitMarkdownByH2(content: string): MarkdownSection[] {
  const lines = content.split("\n");
  const sections: MarkdownSection[] = [];
  let currentSection: MarkdownSection | null = null;
  const preamble: string[] = [];

  let inTableOfContents = false;

  for (const line of lines) {
    // Check if line is an H2 heading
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
      // Save previous section if it exists
      if (currentSection) {
        sections.push(currentSection);
      }

      // Start new section
      const heading = line.replace(/^##\s+/, "").trim();
      currentSection = {
        heading,
        content: line + "\n",
      };
    } else {
      // Add line to current section or preamble
      if (currentSection) {
        currentSection.content += line + "\n";
      } else {
        preamble.push(line);
      }
    }
  }

  // Add the last section
  if (currentSection) {
    sections.push(currentSection);
  }

  // If there's a preamble (content before first H2), add it as first section
  if (preamble.length > 0 && preamble.some((line) => line.trim() !== "")) {
    sections.unshift({
      heading: "Introduction",
      content: preamble.join("\n"),
    });
  }

  return sections;
}

async function copyMarkdown() {
  const notes = readdirSync(docsDir);
  const exports = await Promise.all(
    notes
      .filter(
        (file) =>
          statSync(join(docsDir, file)).isDirectory() &&
          filesToCopy.find((f) => f === file)
      )
      .map(async (noteDir) => {
        const code = noteDir.slice(0, 7).toLowerCase();
        const title = noteDir.slice(9).trim();
        const outDir = join(genDir, code);

        if (existsSync(outDir))
          rmSync(outDir, { recursive: true, force: true });
        mkdirSync(outDir, { recursive: true });

        const mdFile = join(docsDir, noteDir, `${noteDir}.md`);

        if (existsSync(mdFile)) {
          // Copy images for this note
          copyImages(noteDir, code);

          // Read markdown content
          let content = readFileSync(mdFile, "utf-8");

          // Process image paths
          content = renameMarkdownImages(content, code);

          // Split markdown by H2 headings
          const sections = splitMarkdownByH2(content);

          // Write each section to a separate file
          if (sections.length === 0) {
            // No H2 sections found, write as single file
            const outputPath = join(outDir, `${code}.md`);
            writeFileSync(outputPath, content, "utf-8");
          } else {
            sections.forEach((section) => {
              // Adjust heading levels (H2 -> H1, H3 -> H2, etc.)
              let adjustedContent = adjustHeadingLevels(section.content);
              adjustedContent = removeWidthHeight(adjustedContent);

              const sectionName = toSnakeCase(section.heading);
              const filename = `${code}.${sectionName}.md`;
              const outputPath = join(outDir, filename);
              writeFileSync(outputPath, adjustedContent.trim() + "\n", "utf-8");
            });
          }

          const sectionsNoIntro = sections.filter(
            (section) => section.heading !== "Introduction"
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
                  children: sectionsNoIntro.map((section) => {
                    const sectionName = toSnakeCase(section.heading);
                    return {
                      href: `/learn/${code}/${sectionName}`,
                      title: section.heading,
                    };
                  }),
                };

          const itemFileContents = await prettier.format(
            `import { NavigationItem } from "@forest/ui/types/navigation";\n\nexport const ${code}NavItem: NavigationItem = ${JSON.stringify(navItem)};`,
            { parser: "babel-ts" }
          );
          writeFileSync(join(outDir, "item.tsx"), itemFileContents, "utf-8");

          console.log(`✅ Completed: ${noteDir} -> ${code}`);

          return `export * from "./${code}/item";`;
        }
        return null;
      })
  );

  const itemFileContents = await prettier.format(
    exports.filter((item) => item !== null).join("\n"),
    { parser: "babel-ts" }
  );
  writeFileSync(join(genDir, "index.ts"), itemFileContents, "utf-8");
}

createLearnDir();
createPublicImagesDir();
copyMarkdown();
copyLicense();

console.log("✅ Notes and images copied successfully!");
