"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, Phone } from "lucide-react";
import type { DayKey, Pharmacy } from "@/lib/types";
import { DAY_OPTIONS } from "@/lib/constants";

interface PharmacyCardProps {
  pharmacy: Pharmacy;
  highlightDay: DayKey | "all";
  index: number;
}

export function PharmacyCard({
  pharmacy,
  highlightDay,
  index,
}: PharmacyCardProps) {
  const address = pharmacy.roadAddress || pharmacy.jibunAddress;
  const subAddress =
    pharmacy.roadAddress && pharmacy.jibunAddress
      ? pharmacy.jibunAddress
      : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.3) }}
      className="group flex flex-col rounded-3xl bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)]"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[20px] font-bold tracking-tight text-[#191F28]">
            {pharmacy.name}
          </h3>
          {pharmacy.phone && (
            <a
              href={`tel:${pharmacy.phone.replace(/-/g, "")}`}
              className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-medium text-[#3182F6] transition-colors hover:text-[#1B64DA]"
            >
              <Phone className="h-4 w-4" />
              {pharmacy.phone}
            </a>
          )}
        </div>
        <OpenBadge hours={pharmacy.hours} highlightDay={highlightDay} />
      </div>

      <div className="mb-5 space-y-2">
        <div className="flex gap-2 text-[15px] leading-relaxed text-[#4E5968]">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8B95A1]" />
          <div>
            <p>{address}</p>
            {subAddress && (
              <p className="mt-1 text-[13px] text-[#8B95A1]">{subAddress}</p>
            )}
          </div>
        </div>
      </div>

      <HoursGrid hours={pharmacy.hours} highlightDay={highlightDay} />
    </motion.article>
  );
}

function OpenBadge({
  hours,
  highlightDay,
}: {
  hours: Pharmacy["hours"];
  highlightDay: DayKey | "all";
}) {
  const today = new Date().getDay();
  const dayMap: DayKey[] = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];
  const todayKey = dayMap[today];
  const showDay = highlightDay === "all" ? todayKey : highlightDay;
  const todayHours = hours[showDay];

  if (!todayHours) {
    return (
      <span className="shrink-0 rounded-full bg-[#F2F4F6] px-3 py-1.5 text-[13px] font-semibold text-[#8B95A1]">
        휴무
      </span>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E8F3FF] px-3 py-1.5 text-[13px] font-semibold text-[#1B64DA]">
      <Clock className="h-3.5 w-3.5" />
      {todayHours}
    </span>
  );
}

function HoursGrid({
  hours,
  highlightDay,
}: {
  hours: Pharmacy["hours"];
  highlightDay: DayKey | "all";
}) {
  return (
    <div className="mt-auto rounded-2xl bg-[#F9FAFB] p-4">
      <p className="mb-3 text-[13px] font-semibold text-[#6B7684]">요일별 영업시간</p>
      <div className="grid grid-cols-4 gap-2">
        {DAY_OPTIONS.map((day) => {
          const value = hours[day.key];
          const isHighlight = highlightDay === "all" || highlightDay === day.key;

          return (
            <div
              key={day.key}
              className={`rounded-xl px-2.5 py-2 text-center transition-colors ${
                isHighlight && value
                  ? "bg-[#3182F6] text-white"
                  : value
                    ? "bg-white text-[#4E5968]"
                    : "bg-white/60 text-[#B0B8C1]"
              }`}
            >
              <div className="text-[12px] font-semibold">{day.short}</div>
              <div className="mt-0.5 truncate text-[11px] font-medium">
                {value || "-"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface PharmacyListProps {
  pharmacies: Pharmacy[];
  highlightDay: DayKey | "all";
  totalCount: number;
}

export function PharmacyList({
  pharmacies,
  highlightDay,
  totalCount,
}: PharmacyListProps) {
  if (pharmacies.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex min-h-[360px] flex-col items-center justify-center rounded-3xl bg-white p-12 text-center shadow-[0_2px_16px_rgba(0,0,0,0.04)]"
      >
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F2F4F6] text-3xl">
          🔍
        </div>
        <h3 className="text-[20px] font-bold text-[#191F28]">
          검색 결과가 없어요
        </h3>
        <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[#6B7684]">
          주소, 요일, 영업시간 조건을 바꿔 다시 검색해 보세요.
          <br />
          전국 {totalCount.toLocaleString()}개 심야약국 데이터를 검색할 수 있어요.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      {pharmacies.map((pharmacy, index) => (
        <PharmacyCard
          key={pharmacy.id}
          pharmacy={pharmacy}
          highlightDay={highlightDay}
          index={index}
        />
      ))}
    </div>
  );
}

export function ResultHeader({
  count,
  total,
  extractedAt,
}: {
  count: number;
  total: number;
  extractedAt: string;
}) {
  return (
    <div className="mb-6 flex items-end justify-between">
      <div>
        <p className="text-[15px] text-[#6B7684]">
          <span className="text-[28px] font-bold tracking-tight text-[#3182F6]">
            {count.toLocaleString()}
          </span>
          <span className="ml-1 text-[17px] font-semibold text-[#191F28]">
            개 약국
          </span>
          {count !== total && (
            <span className="ml-2 text-[14px] text-[#8B95A1]">
              / 전체 {total.toLocaleString()}개
            </span>
          )}
        </p>
      </div>
      {extractedAt && (
        <p className="text-[13px] text-[#B0B8C1]">데이터 기준 {extractedAt}</p>
      )}
    </div>
  );
}
