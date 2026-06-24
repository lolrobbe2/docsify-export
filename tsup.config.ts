import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    cli: "src/cli/cli.ts",
    plugin: "src/common/index.ts"
  },
  format: ["esm"],
  outDir: "dist",
  clean: true,
  dts: false,
  outExtension() {
    return {
      js: ".mjs"
    };
  }
});