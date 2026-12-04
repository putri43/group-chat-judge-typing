import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// v2 group chat name: the judge has been "typing…" for four days straight.
const chatName = "the judge is typing… (day 4)";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const entryPath = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, chatName, "utf8");

const saved = readFileSync(entryPath, "utf8");
const LIMIT = 140;
if (saved !== chatName) throw new Error("entry.txt does not match the chat name");
if (chatName.length < 1 || chatName.length > LIMIT) throw new Error("chat name outside the 1-140 gate");
