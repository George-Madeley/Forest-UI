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
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const genDir = join(__dirname, "..", "src", "gen", "learn");
const docsDir = join(__dirname, "..", "..", "imports", "notes", "docs");
const pubDir = join(__dirname, "..", "public", "gen");

function createLearnDir() {
  if (existsSync(genDir)) rmSync(genDir, { recursive: true, force: true });
  mkdirSync(genDir, { recursive: true });
}

function createPublicImagesDir() {
  if (!existsSync(pubDir)) {
    mkdirSync(pubDir, { recursive: true });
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
      console.log(`Copied image: ${file} -> /public/gen/${code}/${file}`);
    }
  });
}

function processMarkdownImages(content: string, code: string): string {
  const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
  return content.replace(imageRegex, (_, altText, imagePath) => {
    const filename = imagePath.split("/").pop();
    return `![${altText}](/gen/${code}/${filename})`;
  });
}

function copyMarkdown() {
  const notes = readdirSync(docsDir);
  notes
    .filter((file) => statSync(join(docsDir, file)).isDirectory())
    .forEach((noteDir) => {
      const code = noteDir.slice(0, 7).toLowerCase();
      const outDir = join(genDir, code);

      if (existsSync(outDir)) rmSync(outDir, { recursive: true, force: true });
      mkdirSync(outDir, { recursive: true });

      const mdFile = join(docsDir, noteDir, `${noteDir}.md`);

      if (existsSync(mdFile)) {
        // Copy images for this note
        copyImages(noteDir, code);

        // Read markdown content
        let content = readFileSync(mdFile, "utf-8");

        // Process image paths
        content = processMarkdownImages(content, code);

        // Write processed markdown
        const outputPath = join(outDir, `${code}.md`);
        writeFileSync(outputPath, content, "utf-8");

        console.log(`Processed: ${noteDir} -> ${code}`);
      }
    });
}

createLearnDir();
createPublicImagesDir();
copyMarkdown();

console.log("✅ Notes and images copied successfully!");
