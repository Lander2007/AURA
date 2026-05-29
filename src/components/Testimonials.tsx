"use client";
import Image from "next/image";
import { testimonials } from "@/data/products";
import { useLocale, useTranslations } from "next-intl";

function StarRating({ count }: { count: number }) {
  return (
    <div style={{ display: "flex", gap: 3, marginBottom: 16 }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#C084FC">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const t = useTranslations("Testimonials");
  const locale = useLocale();
  const isRtl = locale === "ar";

  return (
    <section
      id="testimonials"
      style={{
        padding: "120px 0",
        background: "linear-gradient(180deg, #08000F 0%, #0c0018 50%, #08000F 100%)",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 32px" }}>
        {/* Section header */}
        <div className="reveal" style={{ marginBottom: 64, textAlign: "center" }}>
          <span
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
              fontSize: 11,
              color: "#C084FC",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 12,
            }}
          >
            {t("tag")}
          </span>
          <h2
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-bebas)",
              fontSize: isRtl ? "clamp(36px, 5vw, 64px)" : "clamp(48px, 7vw, 80px)",
              letterSpacing: isRtl ? "0" : "-0.02em",
              color: "#fff",
              lineHeight: 1.1,
              whiteSpace: "pre-line",
            }}
          >
            {t("heading")}
          </h2>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
          }}
          className="testimonial-grid"
        >
          {testimonials.map((testimonial, i) => {
            const localizedQuote = t(`items.${testimonial.id}Quote`);
            const localizedSport = t(`items.${testimonial.id}Sport`);

            return (
              <div
                key={testimonial.id}
                className="glass reveal"
                style={{
                  borderRadius: 4,
                  padding: "40px 36px",
                  position: "relative",
                  overflow: "hidden",
                  animationDelay: `${i * 0.15}s`,
                  textAlign: "start",
                }}
              >
                {/* Giant quote mark */}
                <div
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: 120,
                    color: "rgba(192,132,252,0.12)",
                    lineHeight: 0.8,
                    marginBottom: 16,
                    letterSpacing: "-0.04em",
                    userSelect: "none",
                  }}
                >
                  &ldquo;
                </div>

                <StarRating count={testimonial.rating} />

                <p
                  style={{
                    fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                    fontSize: isRtl ? 14 : 15,
                    color: "#9E9EBE",
                    lineHeight: 1.8,
                    marginBottom: 32,
                    fontStyle: "italic",
                  }}
                >
                  &ldquo;{localizedQuote}&rdquo;
                </p>

                {/* Athlete info */}
                <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      overflow: "hidden",
                      position: "relative",
                      flexShrink: 0,
                      border: "2px solid rgba(192,132,252,0.3)",
                    }}
                  >
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      sizes="48px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: 14,
                        fontWeight: 600,
                        color: "#fff",
                      }}
                    >
                      {testimonial.name}
                    </div>
                    <div
                      style={{
                        fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
                        fontSize: 10,
                        color: "#9E9EBE",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginTop: 2,
                      }}
                    >
                      {localizedSport}
                    </div>
                  </div>
                </div>

                {/* Card BG glow (logical insetInlineEnd) */}
                <div
                  style={{
                    position: "absolute",
                    top: -40,
                    insetInlineEnd: -40,
                    width: 160,
                    height: 160,
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(192,132,252,0.05) 0%, transparent 70%)",
                    pointerEvents: "none",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
