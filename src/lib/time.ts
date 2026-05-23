/** Parse "HH:MM" to minutes. Supports 24+ hour notation (e.g. 25:00 = 01:00 next day). */
export function parseTimeToMinutes(time: string): number | null {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return null;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (minutes < 0 || minutes > 59 || hours < 0) return null;

  return hours * 60 + minutes;
}

export function formatMinutes(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export interface TimeRange {
  open: number;
  close: number;
}

/** Parse "09:00~23:30" or "22:00~25:00" into minute range. */
export function parseHoursRange(value: string): TimeRange | null {
  const parts = value.split("~").map((p) => p.trim());
  if (parts.length !== 2) return null;

  const open = parseTimeToMinutes(parts[0]);
  const close = parseTimeToMinutes(parts[1]);
  if (open === null || close === null) return null;

  return { open, close };
}

/** Check if query time falls within operating hours (handles overnight / 25:00). */
export function isOpenAt(queryMinutes: number, range: TimeRange): boolean {
  const { open, close } = range;

  if (close > 24 * 60) {
    // e.g. 22:00~25:00 → open until 01:00 next day
    return queryMinutes >= open || queryMinutes <= close - 24 * 60;
  }

  if (close < open) {
    // overnight within same calendar day notation
    return queryMinutes >= open || queryMinutes <= close;
  }

  return queryMinutes >= open && queryMinutes <= close;
}

/** Check if pharmacy closes at or after the given time on a day. */
export function isOpenUntil(untilMinutes: number, range: TimeRange): boolean {
  const { close } = range;
  const effectiveClose = close > 24 * 60 ? close - 24 * 60 : close;
  const effectiveUntil =
    untilMinutes <= 6 * 60 ? untilMinutes + 24 * 60 : untilMinutes;
  const effectiveCloseAdj =
    effectiveClose <= 6 * 60 ? effectiveClose + 24 * 60 : effectiveClose;

  return effectiveCloseAdj >= effectiveUntil;
}
