#!/usr/bin/env node
/**
 * Lean の点検の直しの件数の記録（docs/tasks/lean-audit-research-management-log.md）の表「件数」から、
 * 五つの観点（分離・繋がり・一般論・一対一・迂回しない）ごとの一日の減りと、いまの減りで件数が零になる日を出す。
 * 加えて、記録の表「終わらせる日の宣言」の最新の宣言の日に零にするのに要る一日の減りと、いまの減りとの比を出す。
 *
 * 記録の表「終わる見込み」には、この出力をそのまま使う。見込みを回ごとに別の数え方で出すと、
 * 前回の見込みから早まったか遅れたかを比べられないので、出し方をここに固定する。
 *
 * - 記録の時刻: 表「件数」の日付の欄の「YYYY-MM-DD HH:MM」（日本時間）。時刻の無い行は、一日一回
 *   15:13 に数えていた間の記録なので、その日の 15:13 とみなす。
 * - 一日の減り: 今回の記録より 24 時間以上前の記録のうち最も新しいもの（無ければ最も古い記録）から
 *   今回までの減りを、その間の日数（時間を 24 で割った値）で割る。記録は数時間ごとに足されるので、
 *   前々回を基準にすると一単位の出入りで大きく振れる。ただし、表「数え方の変更」に載せた観点は、
 *   変えた記録より前の記録を基準にしない（数え方の違う値の差は、直した量ではない）。その観点の基準は、
 *   上の基準と変えた記録のうち新しいほうにする。基準が今回の記録になるなら、一日の減りは測れない。
 * - 観点の零になる日: 今回の記録の時刻に「残り ÷ 一日の減り」の日数を足した日（日本時間）。
 *   残りが零なら、今回まで零が続いている記録のうち最も古いものの日（零になった日。後の記録の日にすると、
 *   済んだ観点の日が記録のたびに遅れて見える）。一日の減りが零以下か測れないなら、日を出さない。
 * - 数えていない観点: 件数の欄が「—」の記録では、その観点を数えていない。その記録の全体の日は、数えた観点だけで決める。
 *   数え始めた記録は表「数え方の変更」に載せる（それより前の記録を基準にしないため）。
 * - 全体の零になる日: 観点の零になる日のうち最も遅い日。ゴールラインは五つが全て零になることなので、
 *   最も遅い観点が全体を決める。一つでも日を出さない観点があれば、全体の日も出さない。
 * - 前回からの変化: 一つ前の記録で同じ計算をした全体の零になる日との差。
 * - 宣言した日: 表「終わらせる日の宣言」の行のうち、宣言した日時が今回の記録の時刻以前で最も新しいものの
 *   「終わらせる日」。その日の終わり（日本時間）までに零にするのに要る観点ごとの一日の減りと、
 *   いまの一日の減りとの比を出す。--target YYYY-MM-DD を付けると、宣言の代わりにその日で出す。
 *
 * 使い方: node structured-latex/tools/estimate-lean-audit-completion.ts [--table] [--target YYYY-MM-DD]
 *   --table を付けると、記録の表「終わる見込み」の全ての行を出す（一日の減りの基準の記録がある回から）。
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { structuredLatexDir } from "./content-modules.ts";

const logPath = join(structuredLatexDir, "..", "docs", "tasks", "lean-audit-research-management-log.md");

const ASPECTS = ["分離", "繋がり", "一般論", "一対一", "迂回しない"] as const;
type Aspect = (typeof ASPECTS)[number];

type MeasurementRecord = { label: string; at: number; counts: Record<Aspect, number | null> };

const DAY_MS = 24 * 60 * 60 * 1000;

function leadingInteger(cell: string): number {
  const match = cell.trim().match(/^[\d,]+/);
  if (match === null) throw new Error(`件数の欄が数で始まっていない: ${cell}`);
  return Number(match[0].replaceAll(",", ""));
}

const logLines = readFileSync(logPath, "utf8").split("\n");

/** 記録の節 heading の表の、日付で始まる行。 */
function sectionRows(heading: string): string[] {
  const start = logLines.findIndex((line) => line.trim() === `## ${heading}`);
  if (start < 0) throw new Error(`節「${heading}」が無い: ${logPath}`);
  const rows: string[] = [];
  for (const line of logLines.slice(start + 1)) {
    if (line.startsWith("## ")) break;
    if (line.startsWith("| 20")) rows.push(line);
  }
  return rows;
}

/** 「YYYY-MM-DD HH:MM」（日本時間）の欄の時刻。 */
function parseMinute(cell: string, what: string): number {
  const match = cell.trim().match(/^(\d{4}-\d{2}-\d{2}) ([01]\d|2[0-3]):([0-5]\d)$/);
  if (match === null) throw new Error(`${what}の日時の欄が「YYYY-MM-DD HH:MM」でない: ${cell}`);
  return Date.parse(`${match[1]}T${match[2]}:${match[3]}:00+09:00`);
}

function readRecords(): MeasurementRecord[] {
  const records: MeasurementRecord[] = [];
  for (const line of sectionRows("件数")) {
    // 列は 日付・読解終点のコミット・分離・繋がり・一般論・一対一・迂回しない・和・差 の順。
    const [dateCell, , separation, connection, generalTheory, oneToOne, bypass] = line.split("|").slice(1, -1);
    if (
      dateCell === undefined ||
      separation === undefined ||
      connection === undefined ||
      generalTheory === undefined ||
      oneToOne === undefined ||
      bypass === undefined
    ) {
      throw new Error(`表「件数」の行の欄が足りない: ${line}`);
    }
    // 時刻つきの欄は「YYYY-MM-DD HH:MM」だけで、後ろに何も続かない。時刻の無い欄は日付の後に注記が続いてよい。
    const match = dateCell.trim().match(/^(\d{4}-\d{2}-\d{2})(?: ([01]\d|2[0-3]):([0-5]\d)$|(?![ T]\d)|$)/);
    if (match === null) throw new Error(`日付の欄が読めない: ${dateCell}`);
    const [, date, hour, minute] = match;
    const time = hour === undefined ? undefined : `${hour}:${minute}`;
    const at = Date.parse(`${date}T${time ?? "15:13"}:00+09:00`);
    if (!Number.isFinite(at)) throw new Error(`日付の欄が読めない: ${dateCell}`);
    const previous = records[records.length - 1];
    if (previous !== undefined && previous.at >= at) throw new Error(`記録の時刻が進んでいない: ${previous.label} → ${dateCell}`);
    records.push({
      label: time === undefined ? date! : `${date} ${time}`,
      at,
      counts: {
        分離: leadingInteger(separation),
        繋がり: leadingInteger(connection),
        一般論: leadingInteger(generalTheory),
        一対一: leadingInteger(oneToOne),
        迂回しない: bypass.trim() === "—" ? null : leadingInteger(bypass),
      },
    });
  }
  return records;
}

/** 表「数え方の変更」: 観点ごとの、数え方を変えた最初の記録の時刻。列は 記録の日付・観点・変えたこと。 */
function readScopeChanges(): { at: number; aspect: Aspect }[] {
  return sectionRows("数え方の変更").map((line) => {
    const [dateCell, aspectCell] = line.split("|").slice(1, -1);
    const aspect = aspectCell?.trim();
    if (dateCell === undefined || !ASPECTS.includes(aspect as Aspect)) throw new Error(`表「数え方の変更」の行が読めない: ${line}`);
    return { at: parseMinute(dateCell, "表「数え方の変更」"), aspect: aspect as Aspect };
  });
}

/** 表「終わらせる日の宣言」: 列は 宣言した日時・終わらせる日（YYYY-MM-DD）・前回の宣言からの変化・理由。 */
function readDeclarations(): { at: number; date: string }[] {
  let previous = -Infinity;
  return sectionRows("終わらせる日の宣言").map((line) => {
    const [atCell, dateCell] = line.split("|").slice(1, -1);
    const date = dateCell?.trim();
    if (atCell === undefined || date === undefined || !/^\d{4}-\d{2}-\d{2}$/.test(date))
      throw new Error(`表「終わらせる日の宣言」の行が読めない: ${line}`);
    const at = parseMinute(atCell, "表「終わらせる日の宣言」");
    if (at <= previous) throw new Error(`表「終わらせる日の宣言」の宣言した日時が進んでいない: ${line}`);
    previous = at;
    return { at, date };
  });
}

const JST_MS = 9 * 60 * 60 * 1000;

/** 時刻（ミリ秒）の日本時間の日付 YYYY-MM-DD。 */
function jstDate(at: number): string {
  return new Date(at + JST_MS).toISOString().slice(0, 10);
}

/** 二つの日付（YYYY-MM-DD）の間の日数。 */
function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY_MS);
}

type AspectEstimate = { remaining: number; perDay: number | null; completion: string | null };
type Estimate = {
  record: MeasurementRecord;
  base: MeasurementRecord;
  /** 今回の記録で数えていない観点は null。 */
  aspects: Record<Aspect, AspectEstimate | null>;
  completion: string | null;
  slowest: Aspect[];
};

/** 一日の減りの基準の記録: 24 時間以上前の記録のうち最も新しいもの。無ければ最も古い記録。 */
function baseIndex(records: MeasurementRecord[], index: number): number | null {
  const now = records[index]!;
  for (let i = index - 1; i >= 0; i--) if (records[i]!.at <= now.at - DAY_MS) return i;
  return index > 0 ? 0 : null;
}

/** 記録 index まで観点 aspect の件数が零で続いている記録のうち、最も古いものの位置。 */
function firstZeroIndex(records: MeasurementRecord[], index: number, aspect: Aspect): number {
  let i = index;
  while (i > 0 && records[i - 1]!.counts[aspect] === 0) i--;
  return i;
}

function estimateAt(records: MeasurementRecord[], index: number): Estimate | null {
  if (index < 0 || index >= records.length) return null;
  const now = records[index]!;
  const b = baseIndex(records, index);
  if (b === null) return null;
  const before = records[b]!;
  const aspects = {} as Record<Aspect, AspectEstimate | null>;
  for (const aspect of ASPECTS) {
    const remaining = now.counts[aspect];
    if (remaining === null) {
      aspects[aspect] = null;
      continue;
    }
    const changedAt = Math.max(-Infinity, ...scopeChanges.filter((c) => c.aspect === aspect && c.at <= now.at).map((c) => c.at));
    const base = before.at >= changedAt ? before : records.find((record) => record.at >= changedAt)!;
    const span = (now.at - base.at) / DAY_MS;
    const baseCount = base.counts[aspect];
    if (baseCount === null) throw new Error(`観点「${aspect}」を数え始めた記録が表「数え方の変更」に無い: ${base.label}`);
    const perDay = span > 0 ? (baseCount - remaining) / span : null;
    const completion =
      remaining === 0
        ? jstDate(records[firstZeroIndex(records, index, aspect)]!.at)
        : perDay !== null && perDay > 0
          ? jstDate(now.at + (remaining / perDay) * DAY_MS)
          : null;
    aspects[aspect] = { remaining, perDay, completion };
  }
  const counted = ASPECTS.flatMap((aspect) => (aspects[aspect] === null ? [] : [{ aspect, completion: aspects[aspect].completion }]));
  const completions = counted.map(({ completion }) => completion);
  const completion = completions.includes(null)
    ? null
    : (completions as string[]).reduce((latest, date) => (date > latest ? date : latest));
  const slowest =
    completion === null
      ? counted.filter((c) => c.completion === null).map((c) => c.aspect)
      : counted.filter((c) => c.completion === completion).map((c) => c.aspect);
  return { record: now, base: before, aspects, completion, slowest };
}

function monthDay(date: string): string {
  const [, month, day] = date.split("-").map(Number);
  return `${month}/${day}`;
}

function formatDate(date: string, reference: string): string {
  return date.slice(0, 4) === reference.slice(0, 4) ? monthDay(date) : `${date.slice(0, 4)}/${monthDay(date)}`;
}

function formatPerDay(perDay: number | null): string {
  if (perDay === null) return "測れない";
  const rounded = Math.round(perDay * 10) / 10;
  if (rounded === 0) return "0";
  return rounded > 0 ? `−${rounded.toLocaleString("en-US")}` : `+${(-rounded).toLocaleString("en-US")}`;
}

function formatChange(current: Estimate, previous: Estimate | null): string {
  if (current.completion === null) return "比べられない（今回は日を出さない）";
  if (previous === null || previous.completion === null) return "比べられない（前回は日を出さなかった）";
  const shift = daysBetween(previous.completion, current.completion);
  const from = formatDate(previous.completion, jstDate(current.record.at));
  if (shift < 0) return `前回の ${from} から ${-shift} 日早まった`;
  if (shift > 0) return `前回の ${from} から ${shift} 日遅れた`;
  return `前回の ${from} から変わらない`;
}

/** いまの減りで零になる日を出さない観点の、出さない理由。 */
function notReaching(perDay: number | null): string {
  return perDay === null ? "数え方を変えた最初の記録" : perDay === 0 ? "減っていない" : "増えている";
}

/** 全体の零になる日を出さないときの、決めている観点と理由。 */
function notReachingOverall(estimate: Estimate): string {
  return estimate.slowest.map((aspect) => `${aspect}が${notReaching(estimate.aspects[aspect]!.perDay)}`).join("・");
}

const records = readRecords();
const scopeChanges = readScopeChanges();
const declarations = readDeclarations();
const targetIndex = process.argv.indexOf("--target");
const target = targetIndex >= 0 ? process.argv[targetIndex + 1] : undefined;
if (targetIndex >= 0 && (target === undefined || !/^\d{4}-\d{2}-\d{2}$/.test(target)))
  throw new Error(`--target の後に YYYY-MM-DD が無い: ${target}`);
if (target !== undefined && process.argv.includes("--table")) throw new Error("--target と --table は一緒に使えない");

if (process.argv.includes("--table")) {
  console.log(`| 日付 | ${ASPECTS.join(" | ")} | 全体 | 前回の見込みからの変化 |`);
  console.log(`|---|${ASPECTS.map(() => "---|").join("")}---|---|`);
  for (let index = 1; index < records.length; index++) {
    const current = estimateAt(records, index);
    if (current === null) continue;
    const today = jstDate(current.record.at);
    const cells = ASPECTS.map((aspect) => {
      const estimate = current.aspects[aspect];
      if (estimate === null) return "—";
      const { perDay, completion } = estimate;
      if (completion === null) return perDay === null ? "数え方を変えた最初の記録（一日の減りを測れない）" : `${notReaching(perDay)}（一日 ${formatPerDay(perDay)}）`;
      return `${formatDate(completion, today)}（一日 ${formatPerDay(perDay)}）`;
    });
    const overall =
      current.completion === null
        ? `日を出さない（${notReachingOverall(current)}）`
        : `${formatDate(current.completion, today)}（${current.slowest.join("・")}）`;
    console.log(
      `| ${current.record.label} | ${cells.join(" | ")} | ${overall} | ${formatChange(current, estimateAt(records, index - 1))} |`,
    );
  }
} else {
  const index = records.length - 1;
  const current = estimateAt(records, index);
  if (current === null) {
    console.log("一日の減りの基準になる記録が無いので、一日の減りを測れない");
  } else {
    const today = jstDate(current.record.at);
    console.log(`記録 ${current.record.label} の時点（一日の減りの基準は記録 ${current.base.label}）`);
    const declared = declarations.filter((d) => d.at <= current.record.at).at(-1)?.date;
    const goal = target ?? declared;
    const goalName = target === undefined ? "宣言した日" : "目標";
    const targetDays = goal === undefined ? null : (Date.parse(`${goal}T24:00:00+09:00`) - current.record.at) / DAY_MS;
    for (const aspect of ASPECTS) {
      const estimate = current.aspects[aspect];
      if (estimate === null) {
        console.log(`${aspect}: 数えていない`);
        continue;
      }
      const { remaining, perDay, completion } = estimate;
      const required =
        targetDays === null
          ? ""
          : remaining === 0
            ? `、${goalName} ${formatDate(goal!, today)} まで済み`
            : targetDays <= 0
              ? `、${goalName} ${formatDate(goal!, today)} を過ぎた`
              : `、${goalName} ${formatDate(goal!, today)} に要る一日 ${formatPerDay(remaining / targetDays)}（いまの ${
                  perDay !== null && perDay > 0
                    ? `${(Math.round(((remaining / targetDays) / perDay) * 10) / 10).toLocaleString("en-US")} 倍`
                    : `減りが${perDay === null ? "測れない" : "無い"}`
                }）`;
      console.log(
        `${aspect}: 残り ${remaining.toLocaleString("en-US")}、一日 ${formatPerDay(perDay)}、いまの減りで零になる日 ${
          completion === null ? `なし（${notReaching(perDay)}）` : formatDate(completion, today)
        }${required}`,
      );
    }
    console.log(
      `全体: いまの減りで零になる日 ${current.completion === null ? `なし（${notReachingOverall(current)}）` : `${formatDate(current.completion, today)}、決めている観点 ${current.slowest.join("・")}`}、${formatChange(current, estimateAt(records, index - 1))}`,
    );
    if (goal === undefined) console.log("宣言した日: 表「終わらせる日の宣言」に、今回の記録より前の宣言が無い");
    else if (target === undefined) console.log(`宣言した日: ${formatDate(goal, today)}`);
  }
}
