import { mkdirSync, writeFileSync } from "node:fs";

const line = "I asked my AI assistant for motivation; it opened my untouched to-do list from March, and we both agreed that was a personal attack.";

console.log(line);

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Local runs may not have a writable /output; the local copy below still lands.
}

try {
  writeFileSync("./entry.txt", line + "\n", "utf8");
} catch {
  // Nothing else to do if the working directory is read-only.
}
