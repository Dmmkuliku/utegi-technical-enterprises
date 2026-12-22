import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
} from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const appDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
);
const repositoryDirectory = path.resolve(appDirectory, "..");
const outputDirectory = path.join(repositoryDirectory, "hosting-package");
const appRelativePath = path.relative(repositoryDirectory, appDirectory);
const require = createRequire(import.meta.url);
const nextPackage = require.resolve("next/package.json");
const nextCli = path.join(path.dirname(nextPackage), "dist", "bin", "next");

if (!existsSync(nextCli)) {
  throw new Error("Install dependencies in polished-utegi with npm ci first.");
}

const build = spawnSync(process.execPath, [nextCli, "build"], {
  cwd: appDirectory,
  env: { ...process.env, BUILD_STANDALONE: "true" },
  stdio: "inherit",
});

if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

const standaloneDirectory = path.join(appDirectory, ".next", "standalone");
const standaloneAppDirectory = path.join(standaloneDirectory, appRelativePath);
const staticDirectory = path.join(appDirectory, ".next", "static");
const publicDirectory = path.join(appDirectory, "public");
const standaloneServer = path.join(standaloneAppDirectory, "server.js");
const tracedModulesDirectory = path.join(standaloneDirectory, "node_modules");

if (!existsSync(standaloneServer)) {
  throw new Error(
    "The standalone build did not produce server.js at the expected path."
  );
}

mkdirSync(outputDirectory, { recursive: true });
for (const entry of readdirSync(outputDirectory)) {
  if (entry !== "README.md" && entry !== ".gitignore") {
    rmSync(path.join(outputDirectory, entry), { recursive: true, force: true });
  }
}

cpSync(standaloneAppDirectory, outputDirectory, { recursive: true });
if (existsSync(tracedModulesDirectory)) {
  cpSync(tracedModulesDirectory, path.join(outputDirectory, "node_modules"), {
    recursive: true,
  });
}
mkdirSync(path.join(outputDirectory, ".next"), { recursive: true });
cpSync(staticDirectory, path.join(outputDirectory, ".next", "static"), {
  recursive: true,
});
cpSync(publicDirectory, path.join(outputDirectory, "public"), {
  recursive: true,
});
copyFileSync(
  path.join(appDirectory, ".env.example"),
  path.join(outputDirectory, ".env.example")
);

console.log(`Hosting package created at ${outputDirectory}`);
console.log("Set the required environment variables on the host and start with: node server.js");
