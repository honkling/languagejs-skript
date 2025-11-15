import { build } from "esbuild";

await build({
    entryPoints: ["./skript.ts"],
    target: ["chrome58", "firefox57"],
    outdir: "./dist"
});