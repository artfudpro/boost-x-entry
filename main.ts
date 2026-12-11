// Boost X entry: copies POSTS.json (the list of our X post addresses)
// into the output directory, unchanged. The house reads POSTS.json from
// the repository itself and scores the posts it names.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// Validate before writing: 1-4 unique x.com status addresses, one account.
const data = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
const posts: string[] = data.posts ?? [];
if (posts.length < 1 || posts.length > 4) throw new Error("need 1-4 posts");
if (new Set(posts).size !== posts.length) throw new Error("duplicate post");
const handles = new Set(posts.map((p) => p.match(/^https:\/\/x\.com\/([^/]+)\/status\/\d+$/)?.[1]));
if (handles.size !== 1 || handles.has(undefined)) throw new Error("posts must be x.com statuses from one account");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "posts.json"), JSON.stringify({ posts }, null, 2) + "\n");
console.log(`posts.json written (${posts.length} posts)`);
