"use client";
import Image from "next/image";
import { ugcImages } from "@/data/products";
import { useLocale, useTranslations } from "next-intl";

export default function UGCGrid() {
  const t = useTranslations("UGC");
  const locale = useLocale();
  const isRtl = locale === "ar";

  return (
    <section
      id="ugc"
      style={{
        padding: "120px 0",
        background: "#08000F",
      }}
    >
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 32px" }}>
        {/* Header */}
        <div className="reveal" style={{ marginBottom: 48, textAlign: "center" }}>
          <h2
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-bebas)",
              fontSize: isRtl ? "clamp(32px, 5vw, 56px)" : "clamp(40px, 6vw, 72px)",
              letterSpacing: isRtl ? "0" : "-0.02em",
              color: "#fff",
              marginBottom: 8,
            }}
          >
            {t("heading")}
          </h2>
          <p
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
              fontSize: 11,
              color: "#9E9EBE",
              letterSpacing: isRtl ? "0" : "0.18em",
              textTransform: "uppercase",
            }}
          >
            {t("tag")}
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 8,
          }}
          className="ugc-cols"
        >
          {ugcImages.map((img, i) => (
            <div
              key={img.id}
              id={`ugc-${img.id}`}
              className="ugc-card reveal"
              style={{
                position: "relative",
                aspectRatio: "1/1",
                overflow: "hidden",
                borderRadius: 2,
                cursor: "pointer",
                animationDelay: `${(i % 3) * 0.1}s`,
              }}
            >
              <Image
                src={img.src}
                alt={t("altText", { number: i + 1 })}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                style={{
                  objectFit: "cover",
                  transition: "transform 0.5s ease",
                  filter: "saturate(0.8)",
                }}
              />
              {/* Violet tint base */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(192,132,252,0.04)",
                  mixBlendMode: "screen",
                  pointerEvents: "none",
                }}
              />
              {/* Hover overlay */}
              <div
                className="ugc-overlay"
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(19,0,32,0.8)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  backdropFilter: "blur(4px)",
                }}
              >
                <div style={{ display: "flex", gap: 24 }}>
                  {/* Likes */}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#fff" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#C084FC" stroke="none">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                    <span style={{ fontFamily: "var(--font-jetbrains)", fontSize: 13, color: "#fff" }}>
                      {img.likes.toLocaleString(locale)}
                    </span>
                  </div>
                  {/* Comments */}
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9E9EBE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    <span style={{ fontFamily: "var(--font-jetbrains)", fontSize: 13, color: "#9E9EBE" }}>
                      {img.comments.toLocaleString(locale)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Follow CTA */}
        <div
          className="reveal"
          style={{
            textAlign: "center",
            marginTop: 48,
          }}
        >
          <a
            id="instagram-link"
            href="#"
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
              fontSize: 12,
              color: "#9E9EBE",
              textDecoration: "none",
              letterSpacing: isRtl ? "0" : "0.15em",
              textTransform: "uppercase",
              borderBottom: "1px solid rgba(158,158,190,0.3)",
              paddingBottom: 2,
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#C084FC")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#9E9EBE")}
          >
            {t("followCTA")}
          </a>
        </div>
      </div>

    </section>
  );
}
