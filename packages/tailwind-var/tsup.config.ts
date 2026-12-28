import { globSync } from "node:fs";
import { defineConfig } from "tsup";

export default defineConfig((options) => {
  let entry = globSync("src/**/*.ts");
  let target = "es2019";

  return [
    {
      entry,
      format: "cjs",
      sourcemap: true,
      target,
      bundle: true,
      dts: true,
      clean: true,
      noExternal: ["ts-extras"],
    },

    {
      entry,
      format: "esm",
      sourcemap: true,
      target,
    },
  ];
});
