import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "tsup";

const CLIENT_DIRECTIVE = '"use client";';

const isClientSource = (input: string) => {
  try {
    return readFileSync(input, "utf8").trimStart().startsWith(CLIENT_DIRECTIVE);
  } catch {
    return false;
  }
};

type BuildResult = {
  metafile?: { outputs: Record<string, { inputs: Record<string, unknown> }> };
  outputFiles?: { path: string; text: string; contents: Uint8Array }[];
};

// esbuild drops "use client" from bundled output, so re-add it to every file that
// contains client code. Entries that only import such a file stay server-safe.
const preserveClientDirectives = {
  name: "preserve-client-directives",
  setup(build: { onEnd: (cb: (result: BuildResult) => void) => void }) {
    build.onEnd((result) => {
      const outputs = result.metafile?.outputs;
      if (!outputs || !result.outputFiles) return;

      const clientOutputs = new Set(
        Object.entries(outputs)
          .filter(
            ([file, output]) =>
              file.endsWith(".js") && Object.keys(output.inputs).some(isClientSource),
          )
          .map(([file]) => resolve(file)),
      );

      for (const file of result.outputFiles) {
        if (!clientOutputs.has(file.path)) continue;
        const code = file.text;
        if (!code.startsWith(CLIENT_DIRECTIVE)) {
          file.contents = new TextEncoder().encode(`${CLIENT_DIRECTIVE}${code}`);
        }
      }
    });
  },
};

export default defineConfig({
  entry: {
    cn: "src/cn.ts",
    alert: "src/alert.tsx",
    avatar: "src/avatar.tsx",
    badge: "src/badge.tsx",
    button: "src/button.tsx",
    checkbox: "src/checkbox.tsx",
    combobox: "src/combobox.tsx",
    dialog: "src/dialog.tsx",
    drawer: "src/drawer.tsx",
    empty: "src/empty.tsx",
    field: "src/field.tsx",
    input: "src/input.tsx",
    "input-group": "src/input-group.tsx",
    item: "src/item.tsx",
    label: "src/label.tsx",
    "otp-field": "src/otp-field.tsx",
    progress: "src/progress.tsx",
    "radio-group": "src/radio-group.tsx",
    select: "src/select.tsx",
    skeleton: "src/skeleton.tsx",
    spinner: "src/spinner.tsx",
    switch: "src/switch.tsx",
    "toast/index": "src/toast/index.ts",
  },
  format: ["esm"],
  target: "es2022",
  dts: true,
  splitting: true,
  sourcemap: true,
  clean: true,
  metafile: true,
  esbuildPlugins: [preserveClientDirectives],
});
