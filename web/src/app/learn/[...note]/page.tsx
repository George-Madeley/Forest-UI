import fs, { existsSync } from "fs";
import { readdir } from "fs/promises";
import { notFound } from "next/navigation";
import { resolve } from "path";

// Generate static params for all MDX files in /src/gen
export async function generateStaticParams() {
  const genDir = resolve(process.cwd(), "src", "gen", "learn");

  try {
    const files = await getAllMDXFiles(genDir);
    const params: Awaited<PageProps<"/learn/[...note]">["params"]>[] = files
      .filter((file) => existsSync(file))
      .map((file) => ({
        note:
          file
            .replace(/\.(md|mdx)$/, "")
            .split(/(\/|\\)/)
            .pop()
            ?.split(".") ?? [],
      }))
      .filter((param) => param.note.length > 0);
    return params;
  } catch {
    return [];
  }
}

// Helper to recursively get all MDX files
async function getAllMDXFiles(
  dir: string,
  baseDir: string = dir
): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = resolve(dir, entry.name);
      if (entry.isDirectory()) {
        return getAllMDXFiles(fullPath, baseDir);
      } else if (entry.name.endsWith(".mdx") || entry.name.endsWith(".md")) {
        // Return relative path from gen directory
        return fullPath.replace(baseDir + "/", "");
      }
      return [];
    })
  );
  return files.flat();
}

export default async function Page({ params }: PageProps<"/learn/[...note]">) {
  const { note } = await params;
  try {
    const [basename = "", subname = "introduction"] = note;
    const filename = [basename, subname].join(".") + ".md";
    const filePath = resolve(
      process.cwd(),
      "src",
      "gen",
      "learn",
      basename,
      filename
    );
    console.log(filePath);
    if (!fs.existsSync(filePath)) {
      throw new Error();
    }
    const MDXContent = await import(`~/gen/learn/${basename}/${filename}`);
    const MdxComponent = MDXContent.default;
    return <MdxComponent />;
  } catch (error) {
    console.warn(`Could not find ${note}`);
    console.error(error);
    notFound();
  }
}
