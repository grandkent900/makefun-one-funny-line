import { mkdirSync, writeFileSync } from "node:fs";

const line = "I replaced my dead plants with plastic ones and still water them from guilt.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");


