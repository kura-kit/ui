import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

function resolveUiPackageJson(): string {
  const candidates = [
    path.resolve(process.cwd(), "packages/ui/package.json"),
    path.resolve(process.cwd(), "../../packages/ui/package.json"),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  return candidates[0]!;
}

/** Reads the `@kurakit/ui` version at build time so the homepage never shows a stale number. */
export function readUiPackageVersion(): string {
  const pkg = JSON.parse(readFileSync(resolveUiPackageJson(), "utf8")) as {
    version: string;
  };
  return pkg.version;
}
