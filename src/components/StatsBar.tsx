"use client";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/data/products";
import { useLocale, useTranslations } from "next-intl";

function useCountUp(target: number, duration: number = 2000, started: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(target * eased);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, started]);

  return count;
}

function StatItem({ value, label, suffix, started }: {
  value: number;
  label: string;
  suffix: string;
  started: boolean;
}) {
  const t = useTranslations("Stats");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const count = useCountUp(value, 2000, started);
  const displayVal = value % 1 !== 0
    ? count.toFixed(1)
    : Math.floor(count).toLocaleString(locale); // Use locale-aware numbers formatting!

  const getStatLabel = (orig: string) => {
    if (orig.includes("Average Rating")) return t("AvgRating");
    if (orig.includes("Million")) return t("MillionAthletes");
    if (orig.includes("Countries")) return t("Countries");
    if (orig.includes("Carbon")) return t("CarbonNeutral");
    return orig;
  };

  const getStatSuffix = (orig: string) => {
    if (isRtl && orig === "M+") return "م+";
    return orig;
  };

  return (
    <div
      className="stat-item"
      style={{
        textAlign: "center",
        flex: 1,
        padding: "48px 24px",
        position: "relative",
        cursor: "default",
        borderInlineEnd: "1px solid rgba(192,132,252,0.08)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(56px, 8vw, 96px)",
          color: "#C084FC",
          letterSpacing: isRtl ? "0" : "-0.04em",
          lineHeight: 1,
          marginBottom: 12,
        }}
      >
        {displayVal}{getStatSuffix(suffix)}
      </div>
      <div
        style={{
          fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
          fontSize: 13,
          color: "#9E9EBE",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          marginBottom: 12,
        }}
      >
        {getStatLabel(label)}
      </div>
      <div className="stat-underline" style={{ margin: "0 auto", maxWidth: 80 }} />
    </div>
  );
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats"
      ref={ref}
      style={{
        background: "#08000F",
        borderTop: "1px solid rgba(192,132,252,0.1)",
        borderBottom: "1px solid rgba(192,132,252,0.1)",
      }}
    >
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
        }}
        className="stats-flex"
      >
        {stats.map((s) => (
          <StatItem
            key={s.label}
            value={s.value}
            label={s.label}
            suffix={s.suffix}
            started={started}
          />
        ))}
      </div>

    </section>
  );
}
