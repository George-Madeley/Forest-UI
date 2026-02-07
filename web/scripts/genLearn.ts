import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
} from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const genDir = join(__dirname, "..", "src", "gen", "learn");
const docsDir = join(__dirname, "..", "..", "imports", "notes", "docs");

function createLearnDir() {
  if (existsSync(genDir)) rmSync(genDir, { recursive: true, force: true });
  mkdirSync(genDir, { recursive: true });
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
      if (existsSync(mdFile)) cpSync(mdFile, join(outDir, `${code}.md`));
    });
}

createLearnDir();
copyMarkdown();
