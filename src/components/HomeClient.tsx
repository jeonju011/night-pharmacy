"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Moon, RotateCcw, Sparkles } from "lucide-react";
import { useMemo } from "react";
import {
  DayPicker,
  QuickRegionChips,
  SearchBar,
  TimeFilter,
  useDebouncedValue,
  useSearchState,
} from "@/components/SearchPanel";
import {
  PharmacyList,
  ResultHeader,
} from "@/components/PharmacyList";
import { filterPharmacies, getRegions } from "@/lib/search";
import type { PharmacyDataset } from "@/lib/types";

interface HomeClientProps {
  data: PharmacyDataset;
}

export function HomeClient({ data }: HomeClientProps) {
  const {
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
  } = useSearchState();

  const debouncedAddress = useDebouncedValue(address);
  const regions = useMemo(() => getRegions(data.pharmacies), [data.pharmacies]);

  const filtered = useMemo(
    () =>
      filterPharmacies(data.pharmacies, {
        address: debouncedAddress,
        day,
        queryTime,
        openUntil,
      }),
    [data.pharmacies, debouncedAddress, day, queryTime, openUntil],
  );

  return (
    <div className="min-h-screen bg-[#F2F4F6]">
      <header className="border-b border-[#E5E8EB]/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-8 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3182F6] text-white shadow-[0_4px_14px_rgba(49,130,246,0.4)]">
              <Moon className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-[22px] font-bold tracking-tight text-[#191F28]">
                심야약국 찾기
              </h1>
              <p className="text-[14px] text-[#6B7684]">
                전국 심야·24시 약국을 한눈에
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full bg-[#F9FAFB] px-4 py-2 text-[14px] text-[#6B7684] md:flex">
            <Sparkles className="h-4 w-4 text-[#3182F6]" />
            {data.count.toLocaleString()}개 약국 등록
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-8 py-10">
        <section className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <h2 className="mb-2 text-[32px] font-bold leading-tight tracking-tight text-[#191F28]">
              밤에도 문 연 약국,
              <br />
              <span className="text-[#3182F6]">빠르게 찾아보세요</span>
            </h2>
            <p className="text-[17px] text-[#6B7684]">
              주소 · 요일 · 영업시간으로 원하는 심야약국을 검색할 수 있어요.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[380px_1fr]">
            <aside className="space-y-5 lg:sticky lg:top-8 lg:self-start">
              <div className="rounded-3xl bg-[#F9FAFB] p-6 ring-1 ring-[#E5E8EB]/60">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-[17px] font-bold text-[#191F28]">검색 필터</h3>
                  <AnimatePresence>
                    {hasFilters && (
                      <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        type="button"
                        onClick={reset}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-[#6B7684] transition-colors hover:bg-white hover:text-[#3182F6]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        초기화
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="mb-2 block text-[14px] font-semibold text-[#4E5968]">
                      주소 검색
                    </label>
                    <SearchBar value={address} onChange={setAddress} />
                    <div className="mt-3">
                      <QuickRegionChips
                        regions={regions}
                        onSelect={(region) => setAddress(region)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-3 block text-[14px] font-semibold text-[#4E5968]">
                      요일 선택
                    </label>
                    <DayPicker selected={day} onChange={setDay} />
                  </div>

                  <div>
                    <label className="mb-3 block text-[14px] font-semibold text-[#4E5968]">
                      영업시간 검색
                    </label>
                    <TimeFilter
                      queryTime={queryTime}
                      openUntil={openUntil}
                      onQueryTimeChange={setQueryTime}
                      onOpenUntilChange={setOpenUntil}
                      selectedDay={day}
                    />
                  </div>
                </div>
              </div>
            </aside>

            <section>
              <ResultHeader
                count={filtered.length}
                total={data.count}
                extractedAt={data.extractedAt}
              />
              <PharmacyList
                pharmacies={filtered}
                highlightDay={day}
                totalCount={data.count}
              />
            </section>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5E8EB] bg-white py-6">
        <p className="text-center text-[13px] text-[#B0B8C1]">
          공공데이터 기반 심야약국 정보 · PC 최적화 버전
        </p>
      </footer>
    </div>
  );
}
