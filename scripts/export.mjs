import { access, rename, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const output = fileURLToPath(new URL("../out", import.meta.url));
const destination = fileURLToPath(new URL("../dist", import.meta.url));

// Keep the previous export intact if Next didn't produce a homepage.
await access(new URL("../out/index.html", import.meta.url));
await rm(destination, { recursive: true, force: true });
await rename(output, destination);
