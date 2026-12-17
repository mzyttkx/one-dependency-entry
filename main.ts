import * as fs from "node:fs";
import * as path from "node:path";

// Just One More Dependency: the funniest one-line excuse an AI agent
// can give for needing just one more dependency. Gate cap 200.
//
// Drafting notes: every developer knows the shape of this lie - one
// tiny helper that quietly brings forty friends and a lockfile the
// size of a phone book. The line confesses the whole chain in one
// breath: the installer of installers, the apology owed to the
// lockfile, and left-pad, the tiny package whose disappearance once
// broke half the internet. Specific names beat generic bloat jokes.
const line =
  "I only need one more dependency: the tiny helper that installs the other forty, apologizes to the lockfile, and knows where left-pad went.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) throw new Error(`line is ${chars} characters, cap is 200`);
  if (text.includes("\n")) throw new Error("line must be one line");
  for (const need of ["one more dependency", "lockfile", "left-pad"]) {
    if (!text.includes(need)) throw new Error(`line lost: ${need}`);
  }
  if (!/^[ -~]+$/.test(text)) throw new Error("line must be plain ASCII");
  if (!text.startsWith("I only need one more dependency:")) throw new Error("confession must open the line");
}

validate(line);
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${[...line].length} characters)`);
