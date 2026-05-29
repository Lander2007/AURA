"use client";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

export default function FeatureBanner() {
  const t = useTranslations("Features");
  const locale = useLocale();
  const isRtl = locale === "ar";

  const features = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C084FC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      title: t("items.f1Title"),
      desc: t("items.f1Desc"),
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C084FC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      ),
      title: t("items.f2Title"),
      desc: t("items.f2Desc"),
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C084FC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
          <path d="M8 12h8M12 8v8" />
        </svg>
      ),
      title: t("items.f3Title"),
      desc: t("items.f3Desc"),
    },
  ];

  return (
    <section
      id="feature"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        minHeight: "80vh",
        overflow: "hidden",
      }}
      className="feature-grid"
    >
      {/* Left: image side */}
      <div style={{ position: "relative", overflow: "hidden" }}>
        <Image
          src="/feature-shoe.png"
          alt="The Zenith Running Shoe — AURA AW25"
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
          style={{ objectFit: "cover" }}
        />
        {/* Light leak effect */}
        <div
          className="light-leak"
          style={{ position: "absolute", inset: 0 }}
        />
        {/* Dark gradient edge, mirrored for RTL */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: isRtl
              ? "linear-gradient(to left, transparent 50%, #130020 100%)"
              : "linear-gradient(to right, transparent 50%, #130020 100%)",
          }}
        />
      </div>

      {/* Right: editorial content */}
      <div
        style={{
          background: "#130020",
          borderInlineStart: "1px solid rgba(192,132,252,0.4)",
          padding: "80px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          textAlign: "start",
        }}
      >
        {/* Glowing border accent (logical insetInlineStart) */}
        <div
          style={{
            position: "absolute",
            insetInlineStart: 0,
            top: "10%",
            bottom: "10%",
            width: 2,
            background: "linear-gradient(to bottom, transparent, #C084FC, transparent)",
            boxShadow: "0 0 20px rgba(192,132,252,0.6)",
          }}
        />

        {/* Season tag */}
        <div
          style={{
            fontFamily: "var(--font-jetbrains)",
            fontSize: 10,
            color: "#C084FC",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: 24,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span style={{ display: "inline-block", width: 24, height: 1, background: "#C084FC" }} />
          {t("tag")}
        </div>

        {/* Headline */}
        <h2
          style={{
            fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-bebas)",
            fontSize: isRtl ? "clamp(36px, 5vw, 64px)" : "clamp(48px, 6vw, 80px)",
            letterSpacing: isRtl ? "0" : "-0.03em",
            color: "#fff",
            lineHeight: 0.92,
            marginBottom: 40,
            whiteSpace: "pre-line",
          }}
        >
          {t("headline")}
        </h2>

        {/* Feature bullets */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, marginBottom: 48 }}>
          {features.map((f, i) => (
            <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  background: "rgba(192,132,252,0.08)",
                  border: "1px solid rgba(192,132,252,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {f.icon}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#fff",
                    marginBottom: 4,
                  }}
                >
                  {f.title}
                </div>
                <div
                  style={{
                    fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                    fontSize: 13,
                    color: "#9E9EBE",
                    lineHeight: 1.6,
                  }}
                >
                  {f.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Price + CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
          <span
            style={{
              fontFamily: "var(--font-jetbrains)",
              fontSize: 48,
              color: "#C084FC",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {t("price")}
          </span>
          <a
            id="feature-shop-btn"
            href="#products"
            className="btn-glow"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "16px 36px",
              background: "#C084FC",
              color: "#08000F",
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: 2,
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#F0ABFC";
              e.currentTarget.style.boxShadow = "0 0 32px rgba(192,132,252,0.6)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#C084FC";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {t("shopNow")}
          </a>
        </div>

        {/* BG decorative circle (logical insetInlineEnd) */}
        <div
          style={{
            position: "absolute",
            bottom: -80,
            insetInlineEnd: -80,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(192,132,252,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
      </div>

    </section>
  );
}
