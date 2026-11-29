/**
 * A contest's standing worked out from the judge's own record of each submission: when it
 * was made, what it got, and who made it. The board and the timeline (ContestTimeline.tsx)
 * both read it from here, so the two never tell different stories.
 *
 * The rules are the ICPC ones as AtCoder and most judges keep them:
 *   - a problem is solved at the judge's time of its first accepted submission in the
 *     contest; a judge that gives no time leaves the moment the editor first saw it;
 *   - each rejected submission before that costs `CONTEST_PENALTY_MINUTES`, except a
 *     compile error and one still being judged;
 *   - a submission made after the clock ran out is shown, but counts for nothing.
 *
 * Pure, so it is checked without a browser (`src/contestStanding.check.ts`).
 */
import { verdictView } from "./workbench.ts";
import type { SubmissionRecord } from "./types";

/** ICPC scoring: twenty minutes on the clock for each rejected try before the one that solved it. */
export const CONTEST_PENALTY_MINUTES = 20;
const PENALTY_MS = CONTEST_PENALTY_MINUTES * 60_000;

export type VerdictKind = "ac" | "wa" | "tle" | "mle" | "re" | "ce" | "partial" | "pending";

/** What a judge's verdict is, whatever words the judge put it in (AtCoder's, Codeforces', BOJ's, DOJ's). */
export const verdictKind = (status: string): VerdictKind => {
  const view = verdictView(status);
  if (view.tone === "accepted") return "ac";
  if (view.tone === "pending") return "pending";
  if (view.tone === "partial") return "partial";
  const text = status.trim().toUpperCase().replace(/_/g, " ");
  if (/^(CE|COMPILATION ERROR)$/.test(text)) return "ce";
  if (/^(TLE|TIME LIMIT EXCEEDED|ILE|IDLENESS LIMIT EXCEEDED)$/.test(text)) return "tle";
  if (/^(MLE|MEMORY LIMIT EXCEEDED)$/.test(text)) return "mle";
  if (/^(RE|RTE|RUNTIME ERROR|CRASHED)$/.test(text)) return "re";
  return "wa";
};

/** The verdict as a marker's short label: the judge's own when it is already short. */
export const verdictShort = (kind: VerdictKind, status: string) => {
  if (kind === "partial") return "PAC";
  if (kind === "pending") return "…";
  if (kind === "ac") return "AC";
  const text = status.trim();
  return text.length <= 4 && !/\s/.test(text) ? text.toUpperCase() : kind.toUpperCase();
};

/** The running part of a contest, in epoch milliseconds. */
export type ContestWindow = { startedAt: number; endsAt: number };

export type StandingSubmission = SubmissionRecord & {
  kind: VerdictKind;
  /** Milliseconds from the start of the contest. */
  offsetMs: number;
  /** Made after the clock ran out: shown, never counted. */
  late: boolean;
  /** One of the rejected tries the penalty counts. */
  penalized: boolean;
  /** The submission that solved the problem. */
  solving: boolean;
};

export type ProblemStanding = {
  /** The submissions made since the contest started, oldest first; late ones included. */
  submissions: StandingSubmission[];
  /** Submissions the judge gave no time for: nothing says whether they were in the contest. */
  untimed: number;
  /** When it was solved, in milliseconds from the start; null while it is not. */
  solvedAtMs: number | null;
  /** Who solved it, when the judge handle is known. */
  solvedBy?: string;
  /** Rejected tries the penalty counts: those before the solve, or all of them while unsolved. */
  tries: number;
  /** What the problem adds to the penalty: its solve time and the tries before it. 0 while unsolved. */
  penaltyMs: number;
};

/**
 * One problem's standing in the contest. `seenSolvedAtMs` is when the editor first saw it
 * accepted, used only when no accepted submission carries the judge's time.
 */
export const problemStanding = (records: SubmissionRecord[] | undefined, window: ContestWindow, seenSolvedAtMs?: number): ProblemStanding => {
  const startedSecond = Math.floor(window.startedAt / 1000);
  const all = records ?? [];
  const untimed = all.filter((record) => !record.at).length;
  const timed = all
    .filter((record) => record.at && record.at >= startedSecond)
    .map((record) => ({ ...record, kind: verdictKind(record.status), offsetMs: Math.max(0, record.at * 1000 - window.startedAt), late: record.at * 1000 > window.endsAt }))
    .sort((left, right) => left.at - right.at);
  const solvingIndex = timed.findIndex((record) => !record.late && record.kind === "ac");
  const counts = (record: (typeof timed)[number], index: number) =>
    !record.late && record.kind !== "ac" && record.kind !== "ce" && record.kind !== "pending" && (solvingIndex === -1 || index < solvingIndex);
  const submissions = timed.map((record, index): StandingSubmission => ({ ...record, penalized: counts(record, index), solving: index === solvingIndex }));
  const tries = submissions.filter((record) => record.penalized).length;
  const solving = solvingIndex === -1 ? undefined : submissions[solvingIndex];
  const solvedAtMs = solving ? solving.offsetMs : seenSolvedAtMs ?? null;
  return {
    submissions,
    untimed,
    solvedAtMs,
    ...(solving?.by ? { solvedBy: solving.by } : {}),
    tries,
    penaltyMs: solvedAtMs === null ? 0 : solvedAtMs + tries * PENALTY_MS,
  };
};

/** The whole contest: problems solved, the penalty, and the solves in the order they came. */
export const contestTotals = (standings: ProblemStanding[]) => {
  const solves = standings.map((standing) => standing.solvedAtMs).filter((at): at is number => at !== null).sort((left, right) => left - right);
  return {
    solved: solves.length,
    penaltyMs: standings.reduce((sum, standing) => sum + standing.penaltyMs, 0),
    solves,
    submissions: standings.reduce((sum, standing) => sum + standing.submissions.filter((record) => !record.late).length, 0),
  };
};

/** Tick marks for a span of `minutes`: a round step that gives four to eight of them. */
export const timeTicks = (minutes: number) => {
  const step = [5, 10, 15, 20, 30, 60, 120, 180, 240].find((candidate) => minutes / candidate <= 8) ?? 360;
  const ticks: number[] = [];
  for (let at = 0; at <= minutes + 1e-9; at += step) ticks.push(at);
  return ticks;
};

/** A contest offset as the timeline labels it: `1:07:32`, or `7:32` under an hour. */
export const formatOffset = (ms: number) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  const pad = (value: number) => String(value).padStart(2, "0");
  const hours = Math.floor(total / 3600);
  return hours ? `${hours}:${pad(Math.floor(total / 60) % 60)}:${pad(total % 60)}` : `${Math.floor(total / 60)}:${pad(total % 60)}`;
};
