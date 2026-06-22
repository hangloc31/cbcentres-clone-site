"use client";

import { useEffect, useState } from "react";

type StatItem = {
  value: number;
  label: string;
};

const STATS: StatItem[] = [
  { value: 28, label: "Chi nhánh cơ sở" },
  { value: 570, label: "Giáo viên nhân viên" },
  { value: 20000, label: "Học viên theo học" },
  { value: 80000, label: "Thí sinh thi Cambridge" },
];

const formatStatValue = (value: number) => `${value.toLocaleString("vi-VN")}+`;

export default function StatsCounter() {
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));

  useEffect(() => {
    const duration = 1200;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(STATS.map((item) => Math.round(item.value * eased)));

      if (progress < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <section className="absolute left-0 right-0 z-10 px-4 pb-8 md:-mt-12 md:pb-0">
      <div className="mx-auto grid max-w-6xl overflow-hidden  bg-[#0F4B89] shadow-2xl shadow-[#0e4b89]/10 ring-1 ring-slate-100 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((item, index) => (
          <div
            key={item.label}
            className="flex min-h-32 flex-col items-center justify-center border-slate-100 px-5 py-7 text-center"
          >
            <span className="text-4xl font-black leading-none tracking-tight text-white md:text-5xl">
              {formatStatValue(counts[index])}
            </span>
            <span className="mt-3 text-sm font-extrabold uppercase tracking-wide text-white md:text-base">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
