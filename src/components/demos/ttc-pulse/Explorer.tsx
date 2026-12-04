"use client";

import { useEffect, useMemo, useState } from "react";
import { drillChoices, entityLabel, type DrillEntity } from "./Drill";
import { formatCount, Heatmap } from "./charts";
import css from "./Explorer.module.css";
import styles from "./TtcPulse.module.css";

const FIRST_DATE = "2014-01-01";
const LAST_DATE = "2026-01-31";
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const HOURS = Array.from({ length: 24 }, (_, i) => i);
const MAX_ENTITIES = 3;
const METRICS = [
  { key: "count", label: "Delay events" },
  { key: "median", label: "Median delay" },
  { key: "p90", label: "90th percentile delay" },
] as const;
type Metric = (typeof METRICS)[number]["key"];
type Mode = DrillEntity["mode"];
type Scope = DrillEntity["scope"];
type EventRow = [date: number, hour: number | null, cause: number, minutes: number | null, direction: number];
type EntityData = { causes: string[]; directions: string[]; rows: EventRow[] };

export type ExploreFilters = {
  ids: string[];
  scope: Scope;
  start: string;
  end: string;
  day: string;
  from: string;
  to: string;
  cause: string;
};

const defaultScope = (mode: Mode): Scope => mode === "subway" ? "station" : "route";
const defaultFilters = (mode: Mode): ExploreFilters => ({
  ids: [], scope: defaultScope(mode), start: FIRST_DATE, end: LAST_DATE, day: "", from: "", to: "", cause: "",
});

function parseDate(value: string | null, fallback: string) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value < FIRST_DATE || value > LAST_DATE) return fallback;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : fallback;
}

function option(value: string | null, max: number) {
  return value !== null && /^(0|[1-9]\d?)$/.test(value) && Number(value) <= max ? value : "";
}

export function readExplore(params: URLSearchParams, mode: Mode): ExploreFilters {
  const defaults = defaultFilters(mode);
  const scope = mode === "subway" && params.get("scope") === "line" ? "line" : defaults.scope;
  const validIds = new Set(drillChoices(mode, scope).map((e) => e.id));
  return {
    scope,
    ids: [...new Set(params.getAll("route").filter((id) => validIds.has(id)))].slice(0, MAX_ENTITIES),
    start: parseDate(params.get("start"), defaults.start),
    end: parseDate(params.get("end"), defaults.end),
    day: option(params.get("day"), 6),
    from: option(params.get("from"), 23),
    to: option(params.get("to"), 23),
    cause: (params.get("cause") ?? "").slice(0, 180),
  };
}

export function writeExplore(params: URLSearchParams, mode: Mode, filters: ExploreFilters) {
  const defaults = defaultFilters(mode);
  for (const id of filters.ids) params.append("route", id);
  for (const key of ["scope", "start", "end", "day", "from", "to", "cause"] as const) {
    if (filters[key] !== defaults[key]) params.set(key, filters[key]);
  }
}

export const exploreEntity = (mode: Mode, entity?: DrillEntity): ExploreFilters => ({
  ...defaultFilters(mode),
  scope: entity?.scope ?? defaultScope(mode),
  ids: entity ? [entity.id] : [],
});

const dateText = (n: number) => {
  const s = String(n);
  return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6)}`;
};
const dateKey = (s: string) => Number(s.replaceAll("-", ""));
const weekday = (n: number) => new Date(dateText(n)).getUTCDay();
const hourLabel = (n: number) => `${String(n).padStart(2, "0")}:00`;
const duration = (n?: number) => n === undefined ? "Unavailable" : `${n.toLocaleString("en-CA", { maximumFractionDigits: 1 })} min`;

function matchingRows(data: EntityData, filters: ExploreFilters) {
  const start = dateKey(filters.start);
  const end = dateKey(filters.end);
  const day = filters.day === "" ? null : Number(filters.day);
  const hasHours = filters.from !== "" || filters.to !== "";
  const from = filters.from === "" ? 0 : Number(filters.from);
  const to = filters.to === "" ? 23 : Number(filters.to);
  const causeId = data.causes.indexOf(filters.cause);
  return data.rows.filter(([date, hour, cause]) => {
    if (date < start || date > end) return false;
    if (day !== null && weekday(date) !== day) return false;
    if (filters.cause && cause !== causeId) return false;
    if (!hasHours) return true;
    if (hour === null) return false;
    return from <= to ? hour >= from && hour <= to : hour >= from || hour <= to;
  });
}

function quantile(sorted: number[], q: number) {
  if (!sorted.length) return undefined;
  const i = (sorted.length - 1) * q;
  return sorted[Math.floor(i)] + (sorted[Math.ceil(i)] - sorted[Math.floor(i)]) * (i % 1);
}

function summarize(rows: EventRow[], data: EntityData) {
  const minutes: number[] = [];
  const hours = Array<number>(24).fill(0);
  const causes = new Map<string, number>();
  for (const [, hour, cause, delay] of rows) {
    if (hour !== null) hours[hour]++;
    if (delay !== null) minutes.push(delay);
    const name = data.causes[cause];
    causes.set(name, (causes.get(name) ?? 0) + 1);
  }
  minutes.sort((a, b) => a - b);
  const peak = Math.max(...hours);
  return {
    count: rows.length,
    median: quantile(minutes, 0.5),
    p90: quantile(minutes, 0.9),
    measured: minutes.length,
    hours,
    peakHour: peak ? hourLabel(hours.indexOf(peak)) : "Unavailable",
    topCause: [...causes.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] ?? "Unavailable",
  };
}

function ComparisonCharts({ entities, summaries }: {
  entities: DrillEntity[];
  summaries: ReturnType<typeof summarize>[];
}) {
  const [metric, setMetric] = useState<Metric>("count");
  const max = Math.max(1, ...summaries.map((summary) => summary[metric] ?? 0));
  const label = METRICS.find((item) => item.key === metric)?.label;
  return (
    <div className={css.charts}>
      <div className={styles.toggle} role="group" aria-label="Chart measure">
        {METRICS.map(({ key, label: text }) => (
          <button key={key} type="button" aria-pressed={metric === key} onClick={() => setMetric(key)}>{text}</button>
        ))}
      </div>
      <ul className={css.comparisonBars} aria-label={label}>
        {entities.map((entity, index) => {
          const summary = summaries[index];
          const value = summary[metric];
          const formatted = metric === "count" ? formatCount(summary.count) : duration(value);
          return (
            <li key={entity.id} className={css.barRow}>
              <span className={css.barLabel}>{entityLabel(entity)}</span>
              <span className={css.barTrack} aria-hidden="true">
                <span style={{ width: `${100 * Math.max(0, value ?? 0) / max}%` }} />
              </span>
              <strong>{formatted}</strong>
              <small>{metric === "count"
                ? (summary.count ? `Peak hour ${summary.peakHour} · Top cause ${summary.topCause}` : "No matching records")
                : `${formatCount(summary.measured)} of ${formatCount(summary.count)} events have delay minutes`}</small>
            </li>
          );
        })}
      </ul>
      {summaries.some(({ hours }) => hours.some(Boolean)) ? (
        <figure className={css.hourly}>
          <figcaption>Recorded delays by hour <span>Toronto time, one colour scale for all rows</span></figcaption>
          <Heatmap
            grid={summaries.map(({ hours }) => hours)}
            rows={entities.map((entity) => entity.scope === "station" ? entity.name || entity.id : entity.id.replace("line-", "Line "))}
            cols={HOURS.map((hour) => String(hour).padStart(2, "0"))}
            colEvery={4}
            cellHeight={22}
            labelWidth="minmax(2.8rem, auto)"
            describe={(row, hour, count) => row < 0 ? "Recorded delay events by hour for the selected routes or stations"
              : `${entityLabel(entities[row])}, ${hourLabel(hour)}: ${formatCount(count)} delay events`}
          />
        </figure>
      ) : null}
    </div>
  );
}

export function Explorer({ mode, filters, onChange, onDetail }: {
  mode: Mode;
  filters: ExploreFilters;
  onChange: (next: ExploreFilters) => void;
  onDetail: (id: string) => void;
}) {
  const options = useMemo(() => drillChoices(mode, filters.scope), [mode, filters.scope]);
  const byId = useMemo(() => new Map(options.map((e) => [e.id, e])), [options]);
  const selected = filters.ids.flatMap((id) => byId.get(id) ?? []);
  const key = selected.map((e) => e.file).join(",");
  const entityType = filters.scope === "line" ? "line" : filters.scope === "station" ? "station" : "route";
  const [result, setResult] = useState<{ key: string; data?: EntityData[]; failed?: boolean }>();
  const [attempt, setAttempt] = useState(0);
  const current = result?.key === key ? result : undefined;

  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    Promise.all(key.split(",").map(async (file) => {
      const response = await fetch(`/demos/ttc-pulse/explorer/${file}.json`, { signal: controller.signal });
      if (!response.ok) throw new Error(String(response.status));
      return await response.json() as EntityData;
    })).then(
      (data) => { if (!controller.signal.aborted) setResult({ key, data }); },
      () => { if (!controller.signal.aborted) setResult({ key, failed: true }); }
    );
    return () => controller.abort();
  }, [key, attempt]);

  const invalid = filters.start > filters.end;
  const data = current?.data;
  const causes = useMemo(() => [...new Set(data?.flatMap((entity) => entity.causes))].sort(), [data]);
  const groups = useMemo(() => invalid ? [] : (data ?? []).map((file) => {
    const rows = matchingRows(file, filters);
    return { rows, summary: summarize(rows, file) };
  }), [data, filters, invalid]);

  const set = (next: Partial<ExploreFilters>) => onChange({ ...filters, ...next });
  const add = (id: string) => {
    if (id && byId.has(id) && filters.ids.length < MAX_ENTITIES && !filters.ids.includes(id)) set({ ids: [...filters.ids, id] });
  };
  const year = filters.start.slice(0, 4) === filters.end.slice(0, 4) && filters.start.endsWith("-01-01") &&
    (filters.end.endsWith("-12-31") || filters.end === LAST_DATE) ? filters.start.slice(0, 4) : "";

  return (
    <section className={css.explorer} aria-label="Drill-down explorer">
      <div className={styles.panel}>
        {mode === "subway" ? (
          <div className={styles.toggle} aria-label="Subway scope" role="group">
            {(["station", "line"] as const).map((scope) => (
              <button key={scope} type="button" aria-pressed={scope === filters.scope}
                onClick={() => scope !== filters.scope && set({ scope, ids: [], cause: "" })}>
                {scope === "station" ? "Stations" : "Lines"}
              </button>
            ))}
          </div>
        ) : null}
        <label className={css.picker}>
          Add {entityType}s to compare
          <select value="" onChange={(event) => add(event.target.value)} disabled={selected.length >= MAX_ENTITIES}>
            <option value="">{selected.length >= MAX_ENTITIES ? "Three selected" : `Choose a ${entityType} (up to three)`}</option>
            {options.filter((e) => !filters.ids.includes(e.id)).map((e) => (
              <option key={e.id} value={e.id}>{entityLabel(e)}</option>
            ))}
          </select>
        </label>
        <div className={css.chips}>
          {selected.map((e) => (
            <button type="button" key={e.id} aria-label={`Remove ${entityLabel(e)}`}
              onClick={() => set({ ids: filters.ids.filter((id) => id !== e.id) })}>
              {entityLabel(e)} <span aria-hidden="true">×</span>
            </button>
          ))}
        </div>
        <div className={css.filters}>
          <label>Year
            <select value={year} onChange={(event) => {
              const y = event.target.value;
              set({ start: y ? `${y}-01-01` : FIRST_DATE, end: y ? (y === "2026" ? LAST_DATE : `${y}-12-31`) : LAST_DATE });
            }}>
              <option value="">All years or custom dates</option>
              {Array.from({ length: 13 }, (_, i) => 2014 + i).map((y) => <option key={y}>{y}</option>)}
            </select>
          </label>
          <label>From date
            <input type="date" min={FIRST_DATE} max={LAST_DATE} value={filters.start} onChange={(e) => set({ start: parseDate(e.target.value, FIRST_DATE) })} />
          </label>
          <label>To date
            <input type="date" min={FIRST_DATE} max={LAST_DATE} value={filters.end} onChange={(e) => set({ end: parseDate(e.target.value, LAST_DATE) })} />
          </label>
          <label>Weekday
            <select value={filters.day} onChange={(e) => set({ day: e.target.value })}>
              <option value="">All days</option>
              {DAYS.map((day, i) => <option key={day} value={i}>{day}</option>)}
            </select>
          </label>
          <label>From hour
            <select value={filters.from} onChange={(e) => set({ from: e.target.value })}>
              <option value="">Start of day</option>
              {HOURS.map((hour) => <option key={hour} value={hour}>{hourLabel(hour)}</option>)}
            </select>
          </label>
          <label>Through hour
            <select value={filters.to} onChange={(e) => set({ to: e.target.value })}>
              <option value="">End of day</option>
              {HOURS.map((hour) => <option key={hour} value={hour}>{hourLabel(hour)}</option>)}
            </select>
          </label>
          <label>Cause
            <select value={filters.cause} onChange={(e) => set({ cause: e.target.value })} disabled={!causes.length && !filters.cause}>
              <option value="">All causes</option>
              {filters.cause && !causes.includes(filters.cause) ? <option>{filters.cause}</option> : null}
              {causes.map((cause) => <option key={cause}>{cause}</option>)}
            </select>
          </label>
        </div>
        <p className={css.note}>Filters apply to every selection. Hours use Toronto time.</p>
        <button type="button" className={styles.inlineLink}
          onClick={() => onChange({ ...defaultFilters(mode), ids: filters.ids, scope: filters.scope })}>Clear filters</button>
        {invalid ? <p role="alert">Choose an end date on or after the start date.</p> : null}
      </div>
      {key && !current && !invalid ? <p role="status" className={css.note}>Loading delay records…</p> : null}
      {current?.failed ? (
        <p role="alert">Delay records did not load. <button type="button" className={styles.inlineLink}
          onClick={() => { setResult(undefined); setAttempt((n) => n + 1); }}>Try again</button></p>
      ) : null}
      {groups.length && data ? (
        <section className={styles.panel} aria-label="Delay comparison">
          <ComparisonCharts entities={selected} summaries={groups.map(({ summary }) => summary)} />
          <p className={css.note}>Counts show reported incidents. The logs do not include all trips. Causes use their recorded names or codes.</p>
          {selected.map((e, i) => (
            <details className={css.records} key={e.id}>
              <summary>{entityLabel(e)} · {formatCount(groups[i].rows.length)} records</summary>
              <button type="button" className={styles.inlineLink} onClick={() => onDetail(e.id)}>Open historical charts</button>
              <p className={css.note}>Showing up to 50 records, newest first.</p>
              <div className={styles.tableScroll} tabIndex={0} aria-label={`Records for ${entityLabel(e)}`}>
                <table className={styles.table}>
                  <thead><tr><th>Date</th><th>Hour</th><th>Cause</th><th>Delay</th><th>Direction</th></tr></thead>
                  <tbody>
                    {groups[i].rows.slice(-50).reverse().map(([date, hour, cause, minutes, direction], j) => (
                      <tr key={j}>
                        <td>{dateText(date)}</td><td>{hour === null ? "Unavailable" : hourLabel(hour)}</td>
                        <td>{data[i].causes[cause]}</td><td>{duration(minutes ?? undefined)}</td>
                        <td>{data[i].directions[direction] || "Unavailable"}</td>
                      </tr>
                    ))}
                    {!groups[i].rows.length ? <tr><td colSpan={5}>No records match these filters.</td></tr> : null}
                  </tbody>
                </table>
              </div>
            </details>
          ))}
        </section>
      ) : null}
    </section>
  );
}
