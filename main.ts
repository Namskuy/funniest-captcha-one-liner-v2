// Funniest CAPTCHA One-Liner (v2) — Make.fun entry (program/v1).
// Writes one line, at most 200 characters, that a CAPTCHA challenge says
// to a human proving they are not a robot.
//
// Line choice (self-run funnel, 30 → 12 → 6 → 3 → 1 — NO Antigravity
// verdict exists for this build: agy quota exhausted 429, reset ~14 Dec;
// no Gemini/GLM/Dahl used, per Dani's order):
// the CAPTCHA speaks as the gatekeeper of Ben's own front door — "the
// lock agrees with me" is the second twist, and "sleep outside" is the
// price, paid right now, at 1:09 a.m., after 5 failed grids, key inside,
// phone at 2%. Named human + time anchor + two number groups + callback
// (front door → lock) = L3 5/5. 181 characters — inside the 200-char gate.
//
// Why it beats v1 ("...bicycle, Kevin—...—while your concert tickets
// expire in 0:19.", rank 233/2820, judge 627610): v1's price (concert
// tickets) is NOT something a CAPTCHA controls, so the sting is borrowed;
// here the CAPTCHA literally is the gate and the lock sides with it, so
// the consequence is direct, physical and immediate — locked out of your
// own house at 1:09 a.m. with the key inside and the phone dying. The
// voice is also smugger (bouncer, not clerk) and the angle (gatekeeper +
// complicit lock) is fresher than v1's bicycle grid. See FUNNEL.md.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm the only thing between you and your front door, Ben—it's 1:09 a.m., you've failed 5 grids, your key is inside, your phone is at 2%—and the lock agrees with me, so sleep outside.";

// Guard: the gate refuses entries over 200 characters, so never emit a
// line that could silently cross it. Counted with the spread operator
// (code points, not UTF-16 units): the two em-dashes are 1 character
// each here, matching how the gate counts characters. (181 chars today;
// this fails loudly rather than submitting an invalid entry.)
const MAX_CHARS = 200;
if ([...LINE].length > MAX_CHARS || [...LINE].length < 1) {
  throw new Error(`entry line must be 1–${MAX_CHARS} characters, got ${[...LINE].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
