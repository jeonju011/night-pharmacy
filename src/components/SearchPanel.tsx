"use client";

import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { DayKey } from "@/lib/types";
import { DAY_OPTIONS } from "@/lib/constants";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = "주소, 약국명으로 검색",
}: SearchBarProps) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8B95A1]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-14 w-full rounded-2xl border border-transparent bg-white pl-14 pr-12 text-[17px] text-[#191F28] shadow-[0_2px_16px_rgba(0,0,0,0.06)] outline-none transition-all placeholder:text-[#B0B8C1] focus:border-[#3182F6] focus:ring-4 focus:ring-[#3182F6]/10"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute right-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#F2F4F6] text-[#6B7684] transition-colors hover:bg-[#E5E8EB]"
          aria-label="검색어 지우기"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

interface DayPickerProps {
  selected: DayKey | "all";
  onChange: (day: DayKey | "all") => void;
}

export function DayPicker({ selected, onChange }: DayPickerProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <DayChip
        label="전체"
        active={selected === "all"}
        onClick={() => onChange("all")}
      />
      {DAY_OPTIONS.map((day) => (
        <DayChip
          key={day.key}
          label={day.label}
          active={selected === day.key}
          onClick={() => onChange(day.key)}
        />
      ))}
    </div>
  );
}

function DayChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors ${
        active
          ? "bg-[#3182F6] text-white shadow-[0_4px_12px_rgba(49,130,246,0.35)]"
          : "bg-white text-[#4E5968] shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:bg-[#F9FAFB]"
      }`}
    >
      {label}
    </motion.button>
  );
}

interface TimeFilterProps {
  queryTime: string;
  openUntil: string;
  onQueryTimeChange: (value: string) => void;
  onOpenUntilChange: (value: string) => void;
  selectedDay: DayKey | "all";
}

export function TimeFilter({
  queryTime,
  openUntil,
  onQueryTimeChange,
  onOpenUntilChange,
  selectedDay,
}: TimeFilterProps) {
  const dayHint =
    selectedDay === "all"
      ? "선택한 요일 중 하나라도"
      : `${DAY_OPTIONS.find((d) => d.key === selectedDay)?.label ?? ""}에`;

  return (
    <div className="grid grid-cols-2 gap-4">
      <TimeInput
        label="이 시간에 영업 중"
        hint={`${dayHint} 해당 시간에 문을 연 약국`}
        value={queryTime}
        onChange={onQueryTimeChange}
      />
      <TimeInput
        label="이 시간까지 영업"
        hint={`${dayHint} 해당 시간까지 영업하는 약국`}
        value={openUntil}
        onChange={onOpenUntilChange}
      />
    </div>
  );
}

function TimeInput({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
      <label className="mb-1 block text-[15px] font-semibold text-[#191F28]">
        {label}
      </label>
      <p className="mb-3 text-[13px] text-[#8B95A1]">{hint}</p>
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-4 text-[16px] text-[#191F28] outline-none transition-colors focus:border-[#3182F6] focus:bg-white focus:ring-4 focus:ring-[#3182F6]/10"
      />
    </div>
  );
}

interface QuickRegionProps {
  regions: string[];
  onSelect: (region: string) => void;
}

export function QuickRegionChips({ regions, onSelect }: QuickRegionProps) {
  const popular = ["서울", "경기", "부산", "대구", "인천", "광주", "대전", "울산"];
  const chips = popular.filter((r) => regions.includes(r));

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-[14px] font-medium text-[#6B7684]">빠른 검색</span>
      {chips.map((region) => (
        <motion.button
          key={region}
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onSelect(region)}
          className="rounded-lg bg-[#E8F3FF] px-3 py-1.5 text-[14px] font-medium text-[#1B64DA] transition-colors hover:bg-[#D4E7FF]"
        >
          {region}
        </motion.button>
      ))}
    </div>
  );
}

export function useDebouncedValue<T>(value: T, delay = 250): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

export function useSearchState(initialAddress = "") {
  const [address, setAddress] = useState(initialAddress);
  const [day, setDay] = useState<DayKey | "all">("all");
  const [queryTime, setQueryTime] = useState("");
  const [openUntil, setOpenUntil] = useState("");

  const reset = useCallback(() => {
    setAddress("");
    setDay("all");
    setQueryTime("");
    setOpenUntil("");
  }, []);

  const hasFilters =
    address.trim() !== "" ||
    day !== "all" ||
    queryTime !== "" ||
    openUntil !== "";

  return {
    address,
    setAddress,
    day,
    setDay,
    queryTime,
    setQueryTime,
    openUntil,
    setOpenUntil,
    reset,
    hasFilters,
  };
}
