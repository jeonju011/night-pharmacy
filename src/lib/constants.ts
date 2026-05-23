import type { DayKey } from "./types";

export const DAY_OPTIONS: { key: DayKey; label: string; short: string }[] = [
  { key: "monday", label: "월요일", short: "월" },
  { key: "tuesday", label: "화요일", short: "화" },
  { key: "wednesday", label: "수요일", short: "수" },
  { key: "thursday", label: "목요일", short: "목" },
  { key: "friday", label: "금요일", short: "금" },
  { key: "saturday", label: "토요일", short: "토" },
  { key: "sunday", label: "일요일", short: "일" },
  { key: "holiday", label: "공휴일", short: "공휴" },
];

export const DAY_LABEL_MAP = Object.fromEntries(
  DAY_OPTIONS.map((d) => [d.key, d.label]),
) as Record<DayKey, string>;
