"use client";

import { useLanguage } from "@/lib/i18n";
import { dateLocaleTag, timelineMonths, todayIso } from "@/lib/dates";

const time = (iso: string) => new Date(`${iso}T00:00:00`).getTime();
const MONTH = 30.44 * 86400000;

/** From the first month of the earliest project to a little past the last one. */
export function barRange(timelines: string[]): [number, number] {
  const all = [todayIso, ...timelines.flatMap(timelineMonths)].map(time);
  return [Math.min(...all) - MONTH, Math.max(...all) + 2 * MONTH];
}

/**
 * One project on the shared calendar: the quiet stretch is planning or design, the solid one is
 * the work itself, and the line is today. Hidden from assistive technology, because the dates are
 * written out beside it.
 */
export function ProjectBar({ timeline, range: [from, to], done }: { timeline: string; range: [number, number]; done: boolean }) {
  const { strings } = useLanguage();
  const at = (ms: number) => `${(((ms - from) / (to - from)) * 100).toFixed(2)}%`;
  const width = (a: number, b: number) => `${(((b - a) / (to - from)) * 100).toFixed(2)}%`;
  const months = timelineMonths(timeline).map(time);
  const today = time(todayIso);
  // One month: the end of planning, or the start of work. Two: the work. Three: planning up to
  // the first, then the work. Four: design, then the work.
  const work: [number, number] = months.length >= 3 ? [months[months.length - 2], months[months.length - 1]] : [months[0], months[1] ?? to];
  const planning: [number, number] | null =
    months.length === 4 ? [months[0], months[1] + MONTH] : months.length === 3 ? [Math.min(today, months[0]), months[0] + MONTH] : null;
  const openEnded = /Planning through|Planificación hasta/.test(timeline) && months.length === 2;
  const spans: { kind: string; span: [number, number] }[] = openEnded
    ? [
        { kind: "plan", span: [Math.min(today, months[0]), months[0] + MONTH] },
        { kind: "open", span: [months[1], to] },
      ]
    : [...(planning ? [{ kind: "plan", span: planning }] : []), { kind: done ? "done" : "work", span: [work[0], work[1] + MONTH] }];

  return (
    <div className="bar" aria-hidden="true">
      {spans.map(({ kind, span }) => (
        <span key={kind} className={`bar-${kind}`} style={{ left: at(span[0]), width: width(span[0], span[1]) }} />
      ))}
      <span className="bar-today" style={{ left: at(today) }}>
        <span>{strings.home.todayLabel}</span>
      </span>
    </div>
  );
}

/** The years along the top. */
export function BarYears({ range: [from, to] }: { range: [number, number] }) {
  const { language } = useLanguage();
  const quarterly = to - from < 30 * MONTH;
  const marks: { ms: number; label: string }[] = [];
  const start = new Date(from);
  for (let year = start.getFullYear(); year <= new Date(to).getFullYear(); year += 1) {
    for (const month of quarterly ? [0, 3, 6, 9] : [0]) {
      const date = new Date(year, month, 1);
      // A mark in the last few percent would have its label cut by the edge of the page.
      if (date.getTime() < from || date.getTime() > to - Math.max(MONTH, (to - from) * 0.07)) continue;
      const name = date.toLocaleDateString(dateLocaleTag(language), { month: "short" }).replace(".", "");
      marks.push({ ms: date.getTime(), label: month === 0 ? String(year) : name });
    }
  }
  return (
    <div className="bar-years" aria-hidden="true">
      {marks.map(({ ms, label }) => (
        <span key={ms} style={{ left: `${(((ms - from) / (to - from)) * 100).toFixed(2)}%` }}>
          {label}
        </span>
      ))}
    </div>
  );
}
