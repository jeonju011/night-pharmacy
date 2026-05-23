import type { DayKey, Pharmacy, SearchFilters } from "./types";
import { isOpenAt, isOpenUntil, parseHoursRange } from "./time";
import { parseTimeToMinutes } from "./time";

function normalize(text: string): string {
  return text.toLowerCase().replace(/\s+/g, "");
}

function matchesAddress(pharmacy: Pharmacy, query: string): boolean {
  if (!query.trim()) return true;

  const q = normalize(query);
  const targets = [
    pharmacy.name,
    pharmacy.roadAddress,
    pharmacy.jibunAddress,
  ].map(normalize);

  return targets.some((t) => t.includes(q));
}

function matchesDay(pharmacy: Pharmacy, day: DayKey | "all"): boolean {
  if (day === "all") return true;
  const hours = pharmacy.hours[day];
  return Boolean(hours && hours.trim());
}

function matchesTime(
  pharmacy: Pharmacy,
  day: DayKey | "all",
  queryTime: string,
  openUntil: string,
): boolean {
  if (day === "all") {
    if (!queryTime && !openUntil) return true;

    const days = Object.keys(pharmacy.hours) as DayKey[];
    return days.some((d) =>
      matchesTimeForDay(pharmacy, d, queryTime, openUntil),
    );
  }

  return matchesTimeForDay(pharmacy, day, queryTime, openUntil);
}

function matchesTimeForDay(
  pharmacy: Pharmacy,
  day: DayKey,
  queryTime: string,
  openUntil: string,
): boolean {
  const raw = pharmacy.hours[day];
  if (!raw) return false;

  const range = parseHoursRange(raw);
  if (!range) return false;

  if (queryTime) {
    const minutes = parseTimeToMinutes(queryTime);
    if (minutes === null) return true;
    if (!isOpenAt(minutes, range)) return false;
  }

  if (openUntil) {
    const until = parseTimeToMinutes(openUntil);
    if (until === null) return true;
    if (!isOpenUntil(until, range)) return false;
  }

  return true;
}

export function filterPharmacies(
  pharmacies: Pharmacy[],
  filters: SearchFilters,
): Pharmacy[] {
  return pharmacies.filter(
    (p) =>
      matchesAddress(p, filters.address) &&
      matchesDay(p, filters.day) &&
      matchesTime(p, filters.day, filters.queryTime, filters.openUntil),
  );
}

export function getRegions(pharmacies: Pharmacy[]): string[] {
  const regions = new Set<string>();

  for (const p of pharmacies) {
    const addr = p.roadAddress || p.jibunAddress;
    const match = addr.match(/^(서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|충북|충남|전북|전남|경북|경남|제주)/);
    if (match) {
      regions.add(match[1]);
    } else {
      const sido = addr.match(/^([가-힣]+(?:특별|광역)?[시도])/);
      if (sido) regions.add(sido[1].replace(/특별|광역/g, "").slice(0, 2));
    }
  }

  return [...regions].sort((a, b) => a.localeCompare(b, "ko"));
}
