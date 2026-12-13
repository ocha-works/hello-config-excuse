// Candidates considered:
// 1. "I needed 400 lines so 'hello world' would have somewhere to hide if it failed code review."
// 2. "I wasn't printing hello world, I was building it a 400-line alibi in case anyone asked why it took all day."
// 3. "I gave hello world 400 lines so it could blame the config when it inevitably said goodbye in production."
// 4. "400 lines was the minimum for hello world to qualify as enterprise software and expense its own coffee."
// 5. "I added a 400-line config because printing 'hello world' alone looked unemployed, and I wanted my first program to at least look like it had a job."
//
// Selected after revision: a sharpened version of #5. The unemployed premise
// is specific to how trivially small "hello world" is, and the triple
// escalation (config -> mortgage -> plausible deniability) makes the excuse
// sound like an agent earnestly over-engineering out of concern, rather
// than a generic "AI writes too much code" joke. Cutting the explanatory
// tail ("look like it had a job") lets the last item land as the punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Hello world looked unemployed, so I gave it a 400-line config, a mortgage, and plausible deniability.";

function validate(entry: string): void {
  const length = [...entry].length;
  if (length < 1 || length > 300) {
    throw new Error(`entry must be 1-300 characters, got ${length}`);
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
  if (!entry.includes("400")) {
    throw new Error("entry must mention the 400 lines");
  }
  if (!/hello world/i.test(entry)) {
    throw new Error("entry must mention hello world");
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${[...ENTRY].length} characters)`);
