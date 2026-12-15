import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const parts = [
  "Deploying on Friday is just",
  "scheduling your panic for Monday,",
];
const setup = parts.join(" ");
const payoff = "with two days of suspense as a bonus.";
const line = [setup, payoff].join(" ");

writeFileSync(`${outputDir}/entry.txt`, line);
console.log(line);
