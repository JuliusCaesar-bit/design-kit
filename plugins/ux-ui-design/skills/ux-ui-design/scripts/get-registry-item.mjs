// Load one shadcn registry item from any URL, for example from GitHub when the registry site is blocked.
// Usage: node get-registry-item.mjs <registry json url> <target folder>
// Behind a proxy set NODE_USE_ENV_PROXY=1.
import { mkdirSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
const [url, dir] = process.argv.slice(2);
const res = await fetch(url);
if (!res.ok) throw new Error(`${res.status} ${url}`);
const item = await res.json();
mkdirSync(dir, { recursive: true });
for (const f of item.files) writeFileSync(join(dir, basename(f.path)), f.content);
console.log("files:", item.files.map((f) => basename(f.path)).join(", "));
console.log("npm:", (item.dependencies ?? []).join(" ") || "none", "| registry:", (item.registryDependencies ?? []).join(" ") || "none");
