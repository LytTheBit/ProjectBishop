import type { Metadata } from "next";
import Link from "next/link";
import NoteShell from "@/components/NoteShell";
import { getViewer } from "@/lib/auth/viewer";
import { getVault } from "@/lib/content/vault";
import { collectCalendarData, getToday, itemsForMonth, type DayItem, type ItemKind } from "@/lib/calendar/items";
import {
  DAYS_PER_MONTH,
  DAYS_PER_WEEK,
  DAY_NOTE_FOLDER,
  MONTHS,
  MONTH_NOTE_FOLDER,
  WEEKDAYS,
  WEEKS_PER_MONTH,
  formatYear,
  monthName,
  seasonName,
  shiftMonth,
} from "@/lib/calendar/harret";

export const metadata: Metadata = { title: "Calendario di Harret" };
export const dynamic = "force-dynamic";

const KIND_LABEL: Record<ItemKind, string> = {
  sessione: "Sessione",
  evento: "Evento",
  festa: "Festa",
  compleanno: "Compleanno",
};

const intParam = (v: string | string[] | undefined) => {
  const n = Number(Array.isArray(v) ? v[0] : v);
  return Number.isInteger(n) ? n : null;
};

export default async function CalendarPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const viewer = await getViewer();
  const vault = await getVault(viewer.role);
  const today = getToday();

  const rawMonth = intParam(params.m);
  const month = rawMonth && rawMonth >= 1 && rawMonth <= 12 ? rawMonth : today.m;
  const yearParam = intParam(params.a);
  const year = yearParam !== null && Math.abs(yearParam) <= 99999 ? yearParam : today.y;

  const prev = shiftMonth(year, month, -1);
  const next = shiftMonth(year, month, 1);
  const href = (y: number, m: number) => `/calendario?a=${y}&m=${m}`;

  const items = itemsForMonth(collectCalendarData(vault), year, month);
  const monthNote = vault.resolve(MONTH_NOTE_FOLDER + monthName(month));
  const dayNote = (i: number) => vault.resolve(DAY_NOTE_FOLDER + WEEKDAYS[i]);
  const isToday = (d: number) => today.y === year && today.m === month && today.d === d;
  const allItems = [...items.entries()].sort(([a], [b]) => a - b);

  const weeks = Array.from({ length: WEEKS_PER_MONTH }, (_, w) => Array.from({ length: DAYS_PER_WEEK }, (_, i) => w * DAYS_PER_WEEK + i + 1));

  return (
    <NoteShell viewer={viewer} tree={vault.tree} wide>
      <h1 className="page-title">Calendario di Harret</h1>

      <div className="cal-head">
        <Link className="button button-small button-secondary" href={href(prev.y, prev.m)} aria-label="Mese precedente">
          ‹
        </Link>
        <div className="cal-title">
          <h2>
            {monthNote ? <Link href={monthNote.url}>{monthName(month)}</Link> : monthName(month)} <span>{formatYear(year)}</span>
          </h2>
          <p>
            {month}° mese · {seasonName(month)}
          </p>
        </div>
        <Link className="button button-small button-secondary" href={href(next.y, next.m)} aria-label="Mese successivo">
          ›
        </Link>
      </div>

      <form className="cal-jump" action="/calendario" method="get">
        <label>
          Mese
          <select name="m" defaultValue={month}>
            {MONTHS.map((name, i) => (
              <option key={name} value={i + 1}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Anno
          <input type="number" name="a" defaultValue={year} />
        </label>
        <button type="submit" className="button button-small">
          Vai
        </button>
        <Link className="button button-small button-secondary" href={href(today.y, today.m)}>
          Oggi
        </Link>
      </form>

      <div className="cal-grid" role="grid" aria-label={`${monthName(month)} ${formatYear(year)}`}>
        {WEEKDAYS.map((name, i) => {
          const note = dayNote(i);
          return (
            <div key={name} className="cal-weekday" role="columnheader">
              {note ? <Link href={note.url}>{name}</Link> : name}
            </div>
          );
        })}
        {weeks.flat().slice(0, DAYS_PER_MONTH).map((d) => {
          const here = items.get(d) ?? [];
          return (
            <div key={d} className={`cal-day${isToday(d) ? " is-today" : ""}${here.length ? " has-items" : ""}`} role="gridcell">
              <span className="cal-num">{d}</span>
              <ul>
                {here.map((it, i) => (
                  <li key={i} className={`cal-chip cal-${it.kind}`}>
                    <Link href={it.href} title={`${KIND_LABEL[it.kind]}: ${it.label}${it.detail ? ` (${it.detail})` : ""}`}>
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <h2 className="section-title">In questo mese</h2>
      {allItems.length === 0 ? (
        <p>Niente in programma: nessuna sessione, evento, festa o compleanno.</p>
      ) : (
        <ul className="cal-list">
          {allItems.flatMap(([d, list]) =>
            list.map((it: DayItem, i) => (
              <li key={`${d}-${i}`}>
                <strong>
                  {d} {monthName(month)}
                </strong>{" "}
                · <span className={`cal-tag cal-${it.kind}`}>{KIND_LABEL[it.kind]}</span> <Link href={it.href}>{it.label}</Link>
                {it.detail ? <span className="hint"> — {it.detail}</span> : null}
              </li>
            )),
          )}
        </ul>
      )}
    </NoteShell>
  );
}
