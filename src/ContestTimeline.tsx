import { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useNow } from "./ContestClock";
import { contestTotals, formatOffset, timeTicks, verdictShort, type ContestWindow, type ProblemStanding, type StandingSubmission, type VerdictKind } from "./contestStanding";
import type { Translate } from "./i18n";
import { Icon } from "./icons";

/** One row of the timeline: a problem of the contest and how it stands. */
export type TimelineProblem = { key: string; label: string; title: string; standing: ProblemStanding };

const ROW = 34;
const AXIS = 24;
const SOLVES = 72;
/** Room at both ends of the plot, so a marker at 0:00 or at the end is not cut in half. */
const PAD = 10;

const KIND_LABEL: Record<VerdictKind, Parameters<Translate>[0]> = {
  ac: "contestKindAc", wa: "contestKindWa", tle: "contestKindTle", mle: "contestKindMle", re: "contestKindRe", ce: "contestKindCe", partial: "contestKindPartial", pending: "contestKindPending",
};
const KIND_ORDER: VerdictKind[] = ["ac", "wa", "tle", "mle", "re", "partial", "ce", "pending"];

type Tip = { x: number; y: number; lines: ReactNode[] };

/** The width of an element, followed as it changes. */
function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(600);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    setWidth(element.clientWidth);
    const observer = new ResizeObserver(() => setWidth(element.clientWidth));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

/**
 * A submission's mark. The verdict is told by its shape as well as its colour — a dot for
 * AC, a cross for a rejection, a triangle for a partial score, a diamond for a compile
 * error, a ring while it is judged — so the colours are never all there is to go by.
 */
function Marker({ kind, late, x, y }: { kind: VerdictKind; late: boolean; x: number; y: number }) {
  const className = `timeline-mark ${late ? "late" : kind}`;
  const r = 5.5;
  if (kind === "ac") return <circle className={className} cx={x} cy={y} r={r} />;
  if (kind === "pending") return <circle className={`${className} ring`} cx={x} cy={y} r={r - 1} />;
  if (kind === "ce") return <path className={`${className} outline`} d={`M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`} />;
  if (kind === "partial") return <path className={className} d={`M${x} ${y - r}L${x + r} ${y + r * 0.8}L${x - r} ${y + r * 0.8}Z`} />;
  const d = r - 1;
  return <g className={`${className} cross`}>
    <circle cx={x} cy={y} r={r + 1} className="timeline-backing" />
    <path d={`M${x - d} ${y - d}L${x + d} ${y + d}M${x + d} ${y - d}L${x - d} ${y + d}`} />
  </g>;
}

/** The legend's sample of one kind, the same mark as on the plot. */
const Swatch = ({ kind, late = false }: { kind: VerdictKind; late?: boolean }) =>
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><Marker kind={kind} late={late} x={7} y={7} /></svg>;

/**
 * Every submission of the contest on its clock: a row for each problem, a mark for each
 * submission where the judge timed it, and below them the solves adding up. In a shared
 * room the record is the whole team's (collab/protocol.ts merges it); a mark tells whose
 * it was, by judge handle, when it is hovered.
 */
export function ContestTimeline({ t, span, problems, folder, onOpen, onClose }: {
  t: Translate;
  span: ContestWindow;
  problems: TimelineProblem[];
  folder: string;
  onOpen: (key: string) => void;
  onClose: () => void;
}) {
  const length = span.endsAt - span.startedAt;
  const now = useNow(Date.now() < span.endsAt);
  const running = now < span.endsAt;
  const [plotRef, width] = useWidth();
  const [tip, setTip] = useState<Tip | null>(null);

  const totals = useMemo(() => contestTotals(problems.map((problem) => problem.standing)), [problems]);
  const all = problems.flatMap((problem) => problem.standing.submissions);
  const handles = [...new Set(all.map((record) => record.by).filter((by): by is string => Boolean(by)))].sort();
  const kinds = KIND_ORDER.filter((kind) => all.some((record) => !record.late && record.kind === kind));
  const anyLate = all.some((record) => record.late);
  const untimed = problems.reduce((sum, problem) => sum + problem.standing.untimed, 0);

  // Past the end only as far as a late submission needs, and never far: the contest is the story.
  const lastLate = Math.max(0, ...all.filter((record) => record.late).map((record) => record.offsetMs));
  const domain = Math.max(length, Math.min(lastLate * 1.04, length * 1.3));
  const x = (ms: number) => PAD + (Math.min(ms, domain) / domain) * Math.max(1, width - 2 * PAD);
  const minutes = length / 60_000;
  const ticks = timeTicks(minutes);
  const plotHeight = AXIS + problems.length * ROW;
  const nowX = running ? x(Math.max(0, now - span.startedAt)) : null;

  const show = (event: { clientX: number; clientY: number }, lines: ReactNode[]) => {
    const box = plotRef.current?.getBoundingClientRect();
    if (box) setTip({ x: event.clientX - box.left, y: event.clientY - box.top, lines });
  };
  const describe = (problem: TimelineProblem, record: StandingSubmission): ReactNode[] => [
    <strong key="head">{problem.label} · {record.status}</strong>,
    <span key="when">{formatOffset(record.offsetMs)}{record.by ? ` · ${record.by}` : ""}</span>,
    <span key="note" className={`timeline-tip-note ${record.late ? "late" : record.kind}`}>{
      record.late ? t("contestTimelineLate")
        : record.solving ? t("contestTimelineSolving")
        : record.penalized ? t("contestTimelinePenalized")
        : record.kind === "ce" ? t("contestTimelineCe")
        : record.kind === "pending" ? t("contestTimelinePending")
        : problem.standing.solvedAtMs !== null && record.offsetMs >= problem.standing.solvedAtMs ? t("contestTimelineAfterSolve")
        : t(KIND_LABEL[record.kind])
    }</span>,
  ];

  // The solves adding up: a step for each, at the time it came.
  const solveY = (count: number) => SOLVES - 14 - (count / Math.max(1, problems.length)) * (SOLVES - 26);
  const stepEnd = running ? Math.max(0, now - span.startedAt) : length;
  const steps = [`M${x(0)} ${solveY(0)}`, ...totals.solves.flatMap((at, index) => [`H${x(at)}`, `V${solveY(index + 1)}`]), `H${x(stepEnd)}`].join("");

  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="contest-timeline" role="dialog" aria-modal="true" aria-labelledby="contest-timeline-title">
      <header className="timeline-head">
        <div>
          <small>{folder}</small>
          <h2 id="contest-timeline-title">{t("contestTimeline")}</h2>
        </div>
        <dl className="timeline-stats">
          <div><dt>{t("contestSolved")}</dt><dd>{totals.solved}<small>/{problems.length}</small></dd></div>
          <div><dt>{t("contestPenalty")}</dt><dd>{Math.round(totals.penaltyMs / 60_000)}<small>{t("contestTimelineMinutes")}</small></dd></div>
          <div><dt>{t("contestTimelineSubmissions")}</dt><dd>{totals.submissions}</dd></div>
        </dl>
        <button className="modal-close" onClick={onClose} aria-label={t("contestTimelineClose")} title={t("contestTimelineClose")} autoFocus><Icon name="close" size={14} /></button>
      </header>

      {(kinds.length > 0 || anyLate || handles.length > 1) && <div className="timeline-legend">
        {kinds.map((kind) => <span key={kind}><Swatch kind={kind} />{t(KIND_LABEL[kind])}</span>)}
        {anyLate && <span><Swatch kind="wa" late />{t("contestKindLate")}</span>}
        {handles.length > 1 && <span className="timeline-team" title={handles.join(", ")}><Icon name="users" size={13} />{t("contestTimelineTeam")} · {handles.join(", ")}</span>}
      </div>}

      <div className="timeline-grid" style={{ gridTemplateRows: `${AXIS}px repeat(${problems.length}, ${ROW}px) ${SOLVES}px` }}>
        <span className="timeline-corner" />
        <div className="timeline-plot" ref={plotRef} style={{ gridRow: `1 / span ${problems.length + 2}` }} onMouseLeave={() => setTip(null)}>
          <svg width={width} height={plotHeight + SOLVES} role="img" aria-label={t("contestTimeline")}>
            {domain > length && <rect className="timeline-overtime" x={x(length)} y={AXIS} width={x(domain) - x(length) + PAD} height={plotHeight - AXIS + SOLVES} />}
            {ticks.map((minute) => <g key={minute}>
              <line className="timeline-grid-line" x1={x(minute * 60_000)} x2={x(minute * 60_000)} y1={AXIS - 4} y2={plotHeight + SOLVES - 12} />
              <text className="timeline-tick" x={x(minute * 60_000)} y={AXIS - 9} textAnchor={minute === 0 ? "start" : "middle"}>{minute >= 60 && minutes > 90 ? `${Math.floor(minute / 60)}:${String(minute % 60).padStart(2, "0")}` : minute}</text>
            </g>)}
            {!ticks.includes(minutes) && <text className="timeline-tick end" x={x(length)} y={AXIS - 9} textAnchor="middle">{t("contestTimelineEnd")}</text>}
            <line className="timeline-end-line" x1={x(length)} x2={x(length)} y1={AXIS - 4} y2={plotHeight + SOLVES - 12} />

            {problems.map((problem, index) => {
              const y = AXIS + index * ROW + ROW / 2;
              const { submissions, solvedAtMs } = problem.standing;
              const inTime = submissions.filter((record) => !record.late);
              const from = inTime[0]?.offsetMs;
              const to = solvedAtMs ?? inTime[inTime.length - 1]?.offsetMs;
              return <g key={problem.key}>
                {index % 2 === 1 && <rect className="timeline-band" x={0} y={y - ROW / 2} width={width} height={ROW} />}
                <line className="timeline-baseline" x1={x(0)} x2={x(length)} y1={y} y2={y} />
                {from !== undefined && to !== undefined && to > from && <line className={`timeline-attempt ${solvedAtMs !== null ? "solved" : ""}`} x1={x(from)} x2={x(to)} y1={y} y2={y} />}
                {solvedAtMs !== null && !submissions.some((record) => record.solving) && <Marker kind="ac" late={false} x={x(solvedAtMs)} y={y} />}
                {submissions.map((record, order) => <g key={`${record.url ?? ""}-${record.at}-${order}`}>
                  <Marker kind={record.kind} late={record.late} x={x(record.offsetMs)} y={y} />
                  <circle className="timeline-hit" cx={x(record.offsetMs)} cy={y} r={11} tabIndex={0}
                    aria-label={`${problem.label} ${verdictShort(record.kind, record.status)} ${formatOffset(record.offsetMs)}${record.by ? ` ${record.by}` : ""}`}
                    onMouseEnter={(event) => show(event, describe(problem, record))}
                    onMouseMove={(event) => show(event, describe(problem, record))}
                    onFocus={() => setTip({ x: x(record.offsetMs), y: y - 8, lines: describe(problem, record) })}
                    onBlur={() => setTip(null)}
                    onClick={() => onOpen(problem.key)} />
                </g>)}
              </g>;
            })}

            <g transform={`translate(0 ${plotHeight})`}>
              <line className="timeline-baseline" x1={x(0)} x2={x(length)} y1={solveY(0)} y2={solveY(0)} />
              <path className="timeline-steps" d={steps} />
              {totals.solves.map((at, index) => <g key={index}>
                <circle className="timeline-mark ac" cx={x(at)} cy={solveY(index + 1)} r={4} />
                <circle className="timeline-hit" cx={x(at)} cy={solveY(index + 1)} r={10}
                  onMouseEnter={(event) => show(event, [<strong key="n">{index + 1}{t("contestTimelineNth")}</strong>, <span key="t">{formatOffset(at)}</span>])}
                  onMouseLeave={() => setTip(null)} />
              </g>)}
            </g>

            {nowX !== null && <g>
              <line className="timeline-now" x1={nowX} x2={nowX} y1={AXIS - 4} y2={plotHeight + SOLVES - 12} />
            </g>}
          </svg>
          {tip && <div className="timeline-tip" style={{ left: Math.min(Math.max(tip.x, 70), width - 70), top: tip.y }}>{tip.lines}</div>}
        </div>
        <span className="timeline-corner" />

        {problems.map((problem) => {
          const { standing } = problem;
          return [
            <button key={`${problem.key}-label`} className={`timeline-label ${standing.solvedAtMs !== null ? "solved" : ""}`} onClick={() => onOpen(problem.key)} title={problem.title}>
              <strong>{problem.label}</strong><span>{problem.title}</span>
            </button>,
            <div key={`${problem.key}-result`} className={`timeline-result ${standing.solvedAtMs !== null ? "solved" : standing.tries ? "failed" : ""}`}>
              {standing.solvedAtMs !== null
                ? <><strong>{formatOffset(standing.solvedAtMs)}</strong>{standing.tries > 0 && <i>-{standing.tries}</i>}<small>{Math.round(standing.penaltyMs / 60_000)}{t("contestTimelineMinutes")}</small></>
                : standing.tries > 0 ? <i>-{standing.tries}</i> : <small>—</small>}
            </div>,
          ];
        })}
        <span className="timeline-label solves">{t("contestTimelineSolves")}</span>
        <div className="timeline-result solves"><strong>{totals.solved}</strong><small>{Math.round(totals.penaltyMs / 60_000)}{t("contestTimelineMinutes")}</small></div>
      </div>

      <footer className="timeline-foot">
        <small>{all.length ? t("contestTimelineHelp") : t("contestTimelineEmpty")}{untimed > 0 ? ` ${t("contestTimelineUntimed")} ${untimed}` : ""}</small>
        {running && <small className="timeline-now-label"><i />{t("contestTimelineNow")} {formatOffset(now - span.startedAt)}</small>}
      </footer>
    </section>
  </div>;
}
