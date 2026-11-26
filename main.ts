import { readFileSync } from "node:fs";

const entry = readFileSync(
  new URL("./text.txt", import.meta.url),
  "utf8",
);

console.log(entry.trimEnd());
