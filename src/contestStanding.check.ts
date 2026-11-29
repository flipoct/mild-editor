/**
 * A quick check of how a contest is scored from the judge's record, run with
 * `node --experimental-strip-types src/contestStanding.check.ts`.
 */
import { contestTotals, formatOffset, problemStanding, timeTicks, verdictKind, verdictShort } from "./contestStanding.ts";

let failed = 0;
const eq = (label: string, got: unknown, want: unknown) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) { failed += 1; console.log("FAIL", label, "\n  got ", JSON.stringify(got), "\n  want", JSON.stringify(want)); }
  else console.log("ok   ", label);
};

// --- verdicts, in each judge's words ---------------------------------------------------------
eq("AtCoder's", ["AC", "WA", "TLE", "MLE", "RE", "CE", "WJ", "3/12", "OLE"].map(verdictKind), ["ac", "wa", "tle", "mle", "re", "ce", "pending", "pending", "wa"]);
eq("Codeforces'", ["OK", "WRONG ANSWER", "TIME LIMIT EXCEEDED", "MEMORY LIMIT EXCEEDED", "RUNTIME ERROR", "COMPILATION ERROR", "TESTING", "IDLENESS LIMIT EXCEEDED"].map(verdictKind), ["ac", "wa", "tle", "mle", "re", "ce", "pending", "tle"]);
eq("scores", ["SCORE 100/100", "SCORE 26/100", "SCORE 0/100", "JUDGING"].map(verdictKind), ["ac", "partial", "wa", "pending"]);
eq("short labels", [verdictShort("wa", "WRONG ANSWER"), verdictShort("wa", "OLE"), verdictShort("partial", "SCORE 26/100"), verdictShort("ac", "OK")], ["WA", "OLE", "PAC", "AC"]);

// --- one problem ------------------------------------------------------------------------------
const start = 1_700_000_000_000;
const window = { startedAt: start, endsAt: start + 100 * 60_000 };
const at = (minutes: number) => Math.floor(start / 1000) + minutes * 60;
const b = problemStanding([
  { status: "AC", url: "s/0", at: at(-30) },
  { status: "WA", url: "s/1", at: at(5), by: "kim" },
  { status: "CE", url: "s/2", at: at(8), by: "lee" },
  { status: "TLE", url: "s/3", at: at(12), by: "kim" },
  { status: "AC", url: "s/4", at: at(41), by: "lee" },
  { status: "WA", url: "s/5", at: at(50), by: "kim" },
  { status: "AC", url: "s/6", at: at(104) },
  { status: "WA", at: 0 },
], window);
eq("a submission from before the contest is not in it", b.submissions.map((record) => record.url), ["s/1", "s/2", "s/3", "s/4", "s/5", "s/6"]);
eq("solved at the judge's time of the first AC", [b.solvedAtMs, b.solvedBy], [41 * 60_000, "lee"]);
eq("rejections before it count, a compile error does not", [b.tries, b.submissions.map((record) => record.penalized)], [2, [true, false, true, false, false, false]]);
eq("the penalty is the solve time and twenty minutes a try", b.penaltyMs, (41 + 40) * 60_000);
eq("after the end is shown and marked late", b.submissions.map((record) => record.late), [false, false, false, false, false, true]);
eq("an untimed submission is only counted", b.untimed, 1);

const late = problemStanding([{ status: "WA", url: "s/1", at: at(10) }, { status: "AC", url: "s/2", at: at(101) }], window);
eq("an AC after the end solves nothing", [late.solvedAtMs, late.tries, late.penaltyMs], [null, 1, 0]);
const seen = problemStanding([{ status: "AC", at: 0 }], window, 17 * 60_000);
eq("a judge with no times leaves the moment it was seen", [seen.solvedAtMs, seen.penaltyMs], [17 * 60_000, 17 * 60_000]);
const waiting = problemStanding([{ status: "WJ", url: "s/1", at: at(3) }, { status: "WA", url: "s/2", at: at(4) }], window);
eq("a submission still judged costs nothing yet", [waiting.tries, waiting.solvedAtMs], [1, null]);

// --- the contest ------------------------------------------------------------------------------
const totals = contestTotals([b, late, seen, waiting]);
eq("totals", [totals.solved, totals.penaltyMs, totals.solves, totals.submissions], [2, (81 + 17) * 60_000, [17 * 60_000, 41 * 60_000], 5 + 1 + 0 + 2]);
eq("ticks for 100 minutes", timeTicks(100), [0, 15, 30, 45, 60, 75, 90]);
eq("ticks for five hours", timeTicks(300), [0, 60, 120, 180, 240, 300]);
eq("offsets", [formatOffset(452_000), formatOffset(4_052_000)], ["7:32", "1:07:32"]);

console.log(failed ? `\n${failed} failed` : "\nall passed");
if (failed) process.exit(1);
