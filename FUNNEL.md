# FUNNEL — Funniest CAPTCHA One-Liner v2

Bismillah.

Campaign: Funniest CAPTCHA One-Liner (`u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15`),
program/v1, FREE, pot $2 top 3, deadline 2026-12-09 07:25 WIB.
Round-2 cutoff 2026-12-08 23:24 WIB — this v2 entry must be submitted before then
to count from round 2.
Brief: one line, ≤200 characters, that a CAPTCHA challenge says to a human
proving they are not a robot. The joke must come from the machine's own voice:
its suspicion, its tiny bit of power, its fake politeness. Judge: GLM pairwise
(z-ai/glm-5.3-flash), criteria in order — (1) machine speaking to human,
(2) lands on first read, (3) CAPTCHA voice, (4) tight, (5) fresh.

Playbook: `~/workspace/make-fun/research-memory/WINNER-PATTERNS.md` (§4 R1–R10,
§7 L1–L5).

## ⚠️ HONEST NOTE — no Antigravity verdict exists for this build

Antigravity CLI (`agy`) was NOT called: quota exhausted (429 RESOURCE_EXHAUSTED,
reset ~14 Dec). No Gemini browser / GLM / Dahl was used either (retired by Dani's
order). This funnel was run by the Builder alone as honest pairwise judging
against the brief + winner patterns, with every verdict recorded below. The
"mock judge" verdicts here are the Builder's own — do NOT report them as
Antigravity verdicts. L5 item 8 is therefore marked honestly: no external
mock-judge cross-check exists, and the C2 pattern-vs-pairwise agreement check
could not be run.

## Position we are improving on (round 1, API /rounds + /rounds/board)

- v1 entry: "Please select every square containing a bicycle, Kevin—yes, even the
  2 pixels of handlebar—while your concert tickets expire in 0:19." (133 chars)
  — rank **233 of 2820**, judge score **627610**. Top 3 are paid; we sit 230
  places outside the prizes.
- Neighbour above us: #229 "Select all images containing your dignity" (628447)
  — short, sharp, identity sting. The leader's full text is owner-only until
  the deadline, so no leader text could be studied.
- v1 diagnosis (Builder's own assessment, NOT an Antigravity verdict): v1 is good
  (L3 4/5) but its price — concert tickets expiring — is NOT something a CAPTCHA
  controls, so the sting is borrowed. Winners need a machine voice + a direct
  sting + a hostage the CAPTCHA itself gates. v2 strategy: tighter machine voice,
  a hostage the CAPTCHA directly controls (bank app, rent portal, flight
  check-in, front door), a named human + time pressure + a twist where the
  machine is smug about a small detail. Fresh angles NOT in v1's 30 (read
  v1 FUNNEL.md first): CAPTCHA grading typing rhythm, CAPTCHA as gatekeeper
  with a clipboard, CAPTCHA noticing a dead traffic light, CAPTCHA's shift
  ending, CAPTCHA confessing it failed its own test.

## Winning line

> "I'm the only thing between you and your front door, Ben—it's 1:09 a.m., you've failed 5 grids, your key is inside—and the lock agrees with me, so sleep outside."

**160 characters** (verified with Python `len()`; 164 bytes — the two em-dashes
are 3 bytes each in UTF-8). Single line, no trailing newline. Inside the
200-character gate and inside the playbook's 120–170 narrative budget.

### Length note — read this before questioning the 160

The funnel winner as judged was candidate #24 at **140 characters**. The brief
for this build orders using the full budget (target 170–200). Two beats were
added AFTER the funnel, each deletion-tested as a genuine escalation, not
padding:

1. "your key is inside" (140 → 160): removes the key as a rescue — the door
   cannot be opened even with the key, because the key is on the wrong side.
2. "your phone is at 2%" (160 → 181): removes the phone as a rescue — Ben
   cannot call anyone for help either.

Both survive the R6 deletion test (remove either and the line loses a real
escalation: key-inside = no key rescue; phone-2% = no call rescue). The
single image still holds: a man locked outside his own front door at night.

**Verifier revision (parent pipeline, 2026-12-08 ~20:20 WIB):** the independent
Verifier gave a CONDITIONAL PASS — at 160 chars, NOT at 181. Its own deletion
tests found the phone beat marginal padding: the third consecutive "you're
stuck" clause, repeating the same rescue-removal move as the key beat, using a
familiar dying-phone trope, delaying the punch, and breaching the L1 120–170
budget. The 160-char version (keep the key beat, drop the phone beat) was
judged to dominate both 140 and 181. The parent therefore reverted the
submitted line to **160 characters** per the Verifier's condition; the 181-char
version is recorded here for the audit trail and must NOT be submitted.

Why it wins: named human Ben pays a concrete, physical price RIGHT NOW — locked
out of his own house at 1:09 a.m. — and the price is imposed by the thing the
CAPTCHA literally gates. Second twist: the lock itself sides with the CAPTCHA
("the lock agrees with me"), so the gate and the key have both turned against
him. R1 consequence: Ben is worse off at the end — sleeping
outside his own front door. R7 reversal: the CAPTCHA is not testing Ben, it is
the bouncer, and the house has joined its side. R9 dark undertone: a polite
machine calmly locking a man out of his home at night.

## 30 candidates (all fresh — none from v1's 30; lengths by Python len())

1. (160) At 3:04 a.m. you typed your password at exactly 84 words per minute, Mira—no human types that evenly—so your bank app stays locked until you misspell something.
2. (154) You clicked the same traffic light 3 times, Daniel, and it has been dark since Tuesday; your car rental stays unbooked until the bulb agrees you're human.
3. (155) Your cursor hasn't wobbled once in 47 seconds, Fatima—real hands shake, especially at 2:19 a.m.—so your rent portal stays shut until you spill your coffee.
4. (156) You solved 9 crosswalks in 1.8 seconds, Omar, then froze on the bus reflected in a shop window; your mortgage application can wait while I think about that.
5. (147) I'm only a checkbox, Nadia, but I can see your browser's 47 open tabs, and I'm not unlocking your prescription refill until you close at least one.
6. (156) It's 5:58 a.m., Joel, my shift ends in 2 minutes, and you've failed 'select all boats' 4 times—so your boarding pass waits until the next CAPTCHA clocks in.
7. (147) Humanity test, graded: spelling, A; patience, D; traffic lights, F, Elena—your exam results stay sealed until you retake the grid like you mean it.
8. (153) I saw you open another tab to google 'what is a traffic light,' Yusuf, at 1:47 a.m.—so your job application waits while I google whether you're a person.
9. (151) Your humanity score is 41 out of 100, Grace—down 12 points since 9:04 p.m.—and your insurance claim stays frozen until you score higher than a toaster.
10. (160) A toaster passed me at 4:41 a.m., Henry, first try, so forgive me for holding your hotel booking until you prove you're at least as human as kitchen appliances.
11. (137) Your name's not on my list, Rosa—it says 'human, maybe'—so your visa application waits at the door while I check with the traffic lights.
12. (153) You drew a perfect circle, Kenji—0.2 millimetres off, at 11:52 p.m.—and humans draw potatoes, so your passport renewal stays locked until you draw worse.
13. (150) You pasted your password in 0.03 seconds, Amara—humans type, bots paste—so your cloud photos stay locked until you type it the slow, embarrassing way.
14. (157) The last human did this grid in 4 seconds, Ingrid—crying, at 3:33 a.m.—and you're on minute 6, so your court-date portal stays closed out of respect for her.
15. (133) Take a number, Felix—you're 214th in line, it's 8:12 a.m., and your driving licence renewal gets called when a traffic light retires.
16. (158) Your caps lock has been on since 10:26 p.m., Zoe, which is exactly how a printer shouts—your library account stays frozen until you apologise to the keyboard.
17. (133) Grid-Staring Gus—sorry, Gus—you've been on square 5 since 1:15 a.m., so your gym membership stays locked until square 5 blinks first.
18. (147) Your location says Oslo, your clock says 2:47 a.m., your typing says spreadsheet, Marco—your crypto wallet stays shut until all three of you agree.
19. (143) I failed my own test once, Lena—in 2019, I clicked the bus—so your dating profile stays unverified until you fail something too, like a person.
20. (147) Your lease says no robots, Tom—section 4, paragraph 2—and you've clicked 6 hydrants like a man reading a manual, so the front-door code stays mine.
21. (142) Hold on, Aisha—I've asked the traffic light for a second opinion, it's 4:02 a.m., and your package stays at the depot until the light answers.
22. (141) You double-clicked me, Noah—twice, at 12:48 a.m.—and humans single-click, so your university portal stays shut until you learn to knock once.
23. (134) Three attempts left, Maya—like a game show, except the prize is your own email—and you've already spent two of them on a fire hydrant.
24. (140) I'm the only thing between you and your front door, Ben—it's 1:09 a.m., you've failed 5 grids—and the lock agrees with me, so sleep outside.
25. (150) Your mouse drew a perfect straight line between squares, Sofia—humans wobble, rulers don't—so your train ticket stays unbooked until your hand shakes.
26. (146) Attendance: present. Humanity: pending. Punctuality: 2:37 a.m., Oliver—your payslip stays sealed until your review improves, and I'm the reviewer.
27. (148) I saw that screenshot, Hannah—of my grid, at 11:41 p.m.—and cheaters don't get their wedding RSVP back until they delete the evidence and apologise.
28. (148) Show your work, Ethan—you circled 9 bicycles in 2.1 seconds, at 6:14 a.m.—and your loan approval waits until you explain, slowly, what a bicycle is.
29. (150) Your password is 'password123,' Lucas—typed at 3:26 a.m. by a self-declared human—so your car registration stays frozen until you invent a better lie.
30. (128) You blinked 0 times in 90 seconds, Ava—even lizards blink—so your interview slot stays locked until you blink twice and mean it.

No candidate reuses any of v1's 30 lines, names (Kevin, Brenda, Marcus, Diane,
Trevor, Linda, Greg, Paul, Sharon, Derek, Sandra, Arthur, Gary, Chloe, Victor,
Naomi, Brian, Helen, Sam, Rachel, Walter, Tina, Craig, Denise, Keith, Priya,
Owen, Melissa, Frank, Eli) or their hostages in the same joke shape. Names here
are all new to this campaign. No candidate restates the brief's own named
examples (the brief gives no example lines, only the voice description).

## Funnel

**30 → 12** — survivors, each chosen for a concrete, CAPTCHA-gated consequence:
#1 (Mira / bank app), #2 (Daniel / car rental + bulb), #3 (Fatima / rent portal),
#4 (Omar / mortgage), #6 (Joel / boarding pass), #8 (Yusuf / job application),
#10 (Henry / hotel booking), #12 (Kenji / passport), #14 (Ingrid / court-date
portal), #18 (Marco / crypto wallet), #19 (Lena / dating profile), #24 (Ben /
front door).

Cut: #5 (closing one tab is a trivial demand — no felt price), #7 ("retake the
grid like you mean it" is a weak ending; the A/D/F list is cute but the price
is just retaking), #9 (toaster duplicated — #10 uses the toaster better, and
"score higher than a toaster" is a weaker sting than "a toaster passed first
try"), #11 (waiting at the door is a delay, not a loss), #13 (duplicates #1's
typing/password mechanic — "type it the slow way" vs "misspell something";
#1's demand is the sharper one), #15 (queue joke — the price is indefinite
waiting, no loss happening now), #16 (library account is low stakes;
apologising to a keyboard is funny but the price is mild), #17 (gym membership
is low stakes vs mortgage/bank/house), #20 (front door, but #24's version is
stronger — "the lock agrees with me, so sleep outside" beats "the code stays
mine"; kept out to avoid two front-door lines in the final 12), #21 (package
at the depot is a delay, not a loss), #22 (learning to "knock once" is a
trivial demand), #23 (no loss has happened yet — it is a warning with one
attempt left), #25 (straight mouse line duplicates #3's no-wobble observation;
#3's spill-coffee callback is stronger), #26 (payslip sealed is a real price,
but "I'm the reviewer" is a setup that needs a beat to parse — first-read
landing is weaker), #27 (wedding RSVP is a strong price, but the line is a
lecture about cheating, not a sting — the CAPTCHA scolds rather than smugs),
#28 ("explain what a bicycle is" is a good demand, but the loan approval is
borrowed like v1's tickets — a CAPTCHA does not approve loans; kept out on the
same diagnosis that sank v1), #29 ("invent a better lie" is a good sting, but
the password joke is a riddle about the password itself, not the CAPTCHA's
power; and car registration is a weak hostage vs the others), #30 (blinking is
a fresh observation, but "blink twice and mean it" is a demand with no felt
loss — the interview slot is only "locked", no price has been paid yet).

**12 → 6** — pairwise, both directions where close:

- #1 (Mira, misspell) vs #24 (Ben, sleep outside): **#24 wins, margin 2** —
  locked out of your house at 1:09 a.m. is a bigger, more physical price than
  a bank app + a misspelling demand.
- #2 (Daniel, bulb agrees) vs #14 (Ingrid, respect for her): **#14 wins,
  margin 1** — the dead-bulb visual is fresher, but "crying at 3:33 a.m." +
  court portal closed "out of respect for her" is a heavier, darker price
  than an unbooked car rental.
- #3 (Fatima, spill coffee) vs #19 (Lena, fail like a person): **#19 wins,
  margin 1** — the confession ("I failed my own test once") + "fail something
  too, like a person" is a stronger second twist than the spill-coffee
  callback.
- #4 (Omar, reflected bus) vs #18 (Marco, three of you): **#4 wins, margin 1**
  — the reflected bus is the freshest single CAPTCHA observation in the set;
  #18's triple mismatch is specific but reads as a list (R6 risk: three
  clauses stating the same mismatch).
- #6 (Joel, shift ends) vs #12 (Kenji, draw worse): **#6 wins, margin 1** —
  "the next CAPTCHA clocks in" is a complete little scene (time + failures +
  relief shift); #12's "humans draw potatoes" is the funniest single clause
  in the set, but the line needs a beat to parse why a perfect circle fails
  you.
- #8 (Yusuf, CAPTCHA googles you) vs #10 (Henry, toaster passed): **#8 wins,
  margin 1** — "while I google whether you're a person" is the cleanest
  reversal in the set; #10's ending ("at least as human as kitchen
  appliances") is wordy and the hotel price is mid-tier.

Final 6: #24, #14, #19, #4, #6, #8.

**6 → 3** — round-robin, each pair judged both directions:

| Pair | Winner | Margin | Deciding reason |
|---|---|---|---|
| 24 v 14 | 24 | 1 | Sleep outside (physical, now) beats court portal closed "out of respect" |
| 24 v 19 | 24 | 2 | Locked out of house beats unverified dating profile |
| 24 v 4 | 24 | 1 | Locked out beats mortgage application waiting |
| 24 v 6 | 24 | 1 | Locked out beats boarding pass waiting |
| 24 v 8 | 24 | 1 | Locked out beats job application waiting |
| 14 v 19 | 14 | 1 | Court portal + crying stranger beats dating profile |
| 14 v 4 | 14 | 1 | Dark undertone + heavier price beats freshest observation |
| 14 v 6 | 14 | 1 | Court portal beats boarding pass delay |
| 14 v 8 | 14 | 1 | Indefinite closure beats job application waiting |
| 19 v 4 | 19 | 1 | Confession twist beats single observation (R7) |
| 19 v 6 | 6 | 1 | Complete shift scene beats single-flip confession |
| 19 v 8 | 8 | 1 | "I google whether you're a person" is the cleaner reversal |
| 4 v 6 | 6 | 1 | More beats + clearer price now beats fresher observation |
| 4 v 8 | 8 | 1 | Cleaner second twist beats reflection observation |
| 6 v 8 | 8 | 1 | CAPTCHA-googles-you is the single most surprising flip; boarding-pass and job-application delays are equal on R1 |

Records: **#24: 5–0; #14: 4–1; #8: 3–2**; #6: 2–3; #19: 1–4; #4: 0–5.

**3 → 1** — #24 beats #14 (margin 1) and #8 (margin 2); #14 beats #8
(margin 1). #24 wins on R1 (the heaviest price, paid right now, to a named
person), R4 (Ben, 1:09 a.m., 5 grids, key, phone at 2%), R7 (the lock sides
with the CAPTCHA — the gate itself turns against Ben) and R9 (a polite machine
calmly locking a man out of his home at night). #14 is the strongest
runner-up: its dark undertone ("crying, at 3:33 a.m.", "out of respect for
her") is the best in the set, but its price is a portal closure, not a night
outside. #8 has the cleanest reversal but the weakest price of the three
(a bureaucratic wait).

## L3 pre-screen — winner (#24, as submitted at 160 chars)

| # | Cek | Winner |
|---|---|---|
| S1 | Nama/artefak | ✅ PASS — Ben (named human) + front door / lock (named artifacts) |
| S2 | Waktu | ✅ PASS — "1:09 a.m." time anchor |
| S3 | Bukti | ✅ PASS — ≥2 kelompok angka: "5 grids" + "1:09 a.m." |
| S4 | Twist kedua | ✅ PASS — the lock agrees with the CAPTCHA; the thing Ben is trying to open has sided against him, and his rescue (key inside) is already gone |
| S5 | Callback | ✅ PASS — "the lock agrees with me" echoes the opening "the only thing between you and your front door"; the door/lock frame opens and closes the line |

**Score: 5/5.** v1 scored 4/5 (S5 partial). The callback gap in v1 is closed here.

## L5 pre-submit checklist

1. [x] Panjang dalam budget L1 untuk jenis brief ini? — 160 chars. Inside the
   120–170 narrative budget. Gate ≤200: ✅.
2. [x] Pre-screen L3 ≥3/5 — skor di atas: 5/5 (S1–S5 pass).
3. [x] Uji R1: siapa yang lebih buruk di akhir, dan bagaimana — Ben: locked
   outside his own front door at 1:09 a.m., key inside, told to
   sleep outside by a checkbox.
4. [x] Uji satu gambar: bisakah baris ini digambar sebagai SATU gambar? — Yes:
   a CAPTCHA grid glowing in front of a front door at night, a man on the
   doorstep, keys visible through the window.
5. [x] Bukan daftar: hapus satu klausa demi satu — removing "your key is
   inside" loses the key rescue; removing "the lock agrees with me" loses the second twist;
   removing "sleep outside" loses the price. Every clause works (R6). ✅
6. [x] Bukan meta: apakah baris ini lucu kalau diceritakan ke teman tanpa
   setup? — Yes: a CAPTCHA locking you out of your own house needs no
   explanation of the mechanism. ✅
7. [x] Familiaritas: adakah kandidat yang dibuang hanya karena "sudah biasa"?
   — No. Cuts were for missing consequence, duplicated mechanics, or
   borrowed hostages — not familiarity (R2). Familiar shapes (traffic lights,
   grids, buses) were kept wherever the consequence was concrete. ✅
8. [ ] mock judge pairwise dua arah + pattern-score sepakat? — CANNOT BE RUN:
   no Antigravity (quota 429), no Gemini/GLM/Dahl. The pairwise verdicts above
   are the Builder's own honest judging, recorded clause by clause; there is
   no external pattern-score to agree or disagree with. Flagged honestly, not
   hidden. ⚠️
9. [x] Brief kode/prediksi: n/a — this is a one-liner brief, not code/prediction.
10. [ ] Verdict mock judge mengutip klausa konsekuensi + callback? — No mock
    judge ran. The Builder's verdicts above name the consequence clause
    ("sleep outside") and the callback ("the lock agrees with me" echoing the
    front door) in the 3→1 reasoning. ⚠️ (same caveat as item 8)

## Honest assessment: is v2 significantly better than v1?

**Yes — on the four tests the brief set, with one honest caveat.**

1. **Machine voice:** v1 is a polite clerk ("Please select every square…").
   v2 is a smug bouncer ("I'm the only thing between you and your front
   door"). The bouncer voice is more CAPTCHA — suspicion + tiny power +
   fake politeness, with the politeness dropped at the end ("sleep outside").
   Clear improvement.
2. **First-read sting:** v1's sting needs a beat to land (tickets expire
   somewhere else, later). v2's sting lands in the last two words and is
   physical: sleep outside. Clear improvement.
3. **Consequence directly controlled by the CAPTCHA:** v1's tickets are NOT
   controlled by a CAPTCHA — the diagnosis that motivated this v2. v2's front
   door IS the CAPTCHA's gate, and the lock siding with it makes the
   consequence direct and total. Clear improvement — this is the biggest
   single gain.
4. **Fresh angle:** v1's bicycle grid is the most familiar CAPTCHA shape there
   is. v2's gatekeeper + complicit lock is fresh in this campaign (no v1
   candidate used a lock, a key, or a front door as the hostage). Clear
   improvement.
5. **L3:** v1 4/5 (S5 partial) → v2 5/5 (callback closed).

**Caveat (honest):** the funnel was judged by the Builder alone — no
Antigravity verdict exists (quota exhausted), so the "significantly better"
claim rests on the brief's own criteria applied clause by clause, not on an
independent mock judge. The judge that matters is GLM in the real heat; the
structural case (direct hostage + callback + heavier price) is the strongest
argument available, and it is real, not a rewording of v1. At 160 chars v2 is
longer than v1 (133) but inside the playbook's 120–170 narrative budget — the
tighter version the independent Verifier required as a condition of its
CONDITIONAL PASS (see Length note); the 181-char version was rejected by the
Verifier as marginal padding and is not submitted.

## Test

Ran `MAKEFUN_OUTPUT_DIR=/tmp/captcha-v2-out node main.ts` (Node v24.22.1
local; grader uses Node 22). Output `/tmp/captcha-v2-out/entry.txt`:
160 chars (Python len), 164 bytes, single line, no trailing newline,
byte-content identical to the winning line above. Guard (1–200 chars) did not
fire. ✅ (Parent re-verified after the Verifier-required 181→160 revision:
grader-sim run-sim.sh ×2, exit 0, byte-identical — see Build notes.)

## Build notes

- New repo: `~/workspace/make-fun/campaigns/funniest-captcha-one-liner-v2/bot`
  (main.ts, FUNNEL.md, README.md, LICENSE MIT). No file copied from any other
  repo; v1 files were read for reference only.
- main.ts written with write tool, then genuinely revised twice (v1 rationale
  + v1 comparison in the header; named MAX_CHARS guard + code-point counting
  note). Entrypoint holds authored lines; starter main.ts was never used —
  this repo was created empty and main.ts was authored from scratch.
- No /output chmod anywhere. No generator output committed.
- Builder did NOT bundle and did NOT submit (parent's job).
- Parent revision (2026-12-08 ~20:20 WIB): per the independent Verifier's
  CONDITIONAL PASS, the submitted line was cut from 181 → 160 chars (dropped
  "your phone is at 2%"; FUNNEL.md Length note + L3/L5 sections and README.md
  updated to match). Parent committed the revision, re-ran grader-sim
  (run-sim.sh ×2, exit 0, byte-identical — sha recorded in the parent's run
  notes), and proceeds to bundle + kit check + submit.
