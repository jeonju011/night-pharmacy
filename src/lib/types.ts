export type DayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday"
  | "holiday";

export interface Pharmacy {
  id: string;
  name: string;
  phone: string;
  roadAddress: string;
  jibunAddress: string;
  hours: Partial<Record<DayKey, string>>;
}

export interface PharmacyDataset {
  extractedAt: string;
  count: number;
  pharmacies: Pharmacy[];
}

export interface SearchFilters {
  address: string;
  day: DayKey | "all";
  queryTime: string;
  openUntil: string;
}
