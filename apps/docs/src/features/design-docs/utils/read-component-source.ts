import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export interface ComponentSourceFile {
  path: string;
  code: string;
}

function resolveUiSrcDir(): string {
  const candidates = [
    path.resolve(process.cwd(), "packages/ui/src"),
    path.resolve(process.cwd(), "../../packages/ui/src"),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  return candidates[0]!;
}

/** Reads actual component source files under `packages/ui/src` on the server for the "Installation -> Manual" tab. */
export function readComponentSources(
  relativeFiles: readonly string[],
): readonly ComponentSourceFile[] {
  const baseDir = resolveUiSrcDir();

  return relativeFiles.map((relPath) => {
    const absPath = path.join(baseDir, relPath);
    const code = readFileSync(absPath, "utf8");
    return {
      path: `packages/ui/src/${relPath}`,
      code,
    };
  });
}
