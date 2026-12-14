import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My bed filed a restraining order against my alarm, and legally I had to stay until the hearing at noon.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`${line.length} chars: ${line}`);
