// Boost X entry: copies POSTS.json (the list of our X post addresses)
// into the output directory, unchanged. The house reads POSTS.json from
// the repository itself and scores the posts it names.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "posts.json"));
console.log("posts.json written");
