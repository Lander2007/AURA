"use client";
import Image from "next/image";
import { categories, type ProductCategory } from "@/data/products";
import { useFilterStore } from "@/store/filterStore";
import { useLocale, useTranslations } from "next-intl";

const categoryMapping: Record<string, ProductCategory | "All"> = {
  "Running": "Running",
  "Training": "Training",
  "Yoga": "Yoga",
  "Outdoors": "Running", // Map Outdoors category card to Running products
};

export default function CategoryCards() {
  const t = useTranslations("Categories");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const setActiveCategory = useFilterStore((s) => s.setActiveCategory);

  return (
    <section
      id="categories"
      style={{
        maxWidth: 1440,
        margin: "0 auto",
        padding: "120px 32px",
      }}
    >
      {/* Section header */}
      <div
        className="reveal"
        style={{
          marginBottom: 48,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <div style={{ textAlign: "start" }}>
          <span
            style={{
              fontFamily: "var(--font-jetbrains)",
              fontSize: 11,
              color: "#C084FC",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            {t("title")}
          </span>
          <h2
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-bebas)",
              fontSize: isRtl ? "clamp(36px, 5vw, 64px)" : "clamp(48px, 6vw, 80px)",
              letterSpacing: isRtl ? "0" : "-0.02em",
              color: "#fff",
              marginTop: 8,
              lineHeight: 0.95,
              whiteSpace: "pre-line",
            }}
          >
            {t("header")}
          </h2>
        </div>
        <a
          href="#products"
          onClick={() => setActiveCategory("All")}
          style={{
            fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
            fontSize: 13,
            color: "#9E9EBE",
            textDecoration: "none",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            borderBottom: "1px solid rgba(158,158,190,0.3)",
            paddingBottom: 2,
            transition: "color 0.2s ease",
            whiteSpace: "nowrap",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#C084FC")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#9E9EBE")}
        >
          {t("viewAll")}
        </a>
      </div>

      {/* Cards grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
        }}
        className="cat-grid"
      >
        {categories.map((cat, i) => {
          const filterCat = categoryMapping[cat.name] || "All";
          const localizedName = t(cat.name);

          return (
            <a
              key={cat.id}
              href="#products"
              onClick={() => setActiveCategory(filterCat)}
              id={`category-${cat.name.toLowerCase()}`}
              className="cat-card reveal"
              style={{
                display: "block",
                position: "relative",
                borderRadius: 4,
                overflow: "hidden",
                aspectRatio: "3/4",
                textDecoration: "none",
                background: "#130020",
                animationDelay: `${i * 0.1}s`,
                transition: "transform 0.4s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(-4px)";
                el.style.boxShadow = "inset 0 0 40px rgba(192,132,252,0.08), 0 0 40px rgba(192,132,252,0.12)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
              }}
            >
              {/* Image */}
              <Image
                src={cat.image}
                alt={localizedName}
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 25vw"
                style={{
                  objectFit: "cover",
                  transition: "transform 0.6s ease, filter 0.4s ease",
                }}
                className="cat-img"
              />

              {/* Violet tint overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(8,0,15,0.95) 0%, rgba(19,0,32,0.5) 40%, rgba(192,132,252,0.05) 100%)",
                  transition: "background 0.4s ease",
                }}
              />

              {/* Product count top-right (logical insetInlineEnd) */}
              <div
                style={{
                  position: "absolute",
                  top: 16,
                  insetInlineEnd: 16,
                  fontFamily: "var(--font-jetbrains)",
                  fontSize: 10,
                  color: "rgba(255,255,255,0.5)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {t("stylesCount", { count: cat.count })}
              </div>

              {/* Bottom content */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "24px 20px",
                  textAlign: "start",
                }}
              >
                <h3
                  style={{
                    fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-bebas)",
                    fontSize: isRtl ? 28 : 40,
                    color: "#fff",
                    letterSpacing: isRtl ? "0" : "0.02em",
                    lineHeight: 1,
                    marginBottom: 10,
                  }}
                >
                  {localizedName}
                </h3>
                <div
                  className="cat-explore"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#C084FC",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  {t("explore")}
                </div>
              </div>
            </a>
          );
        })}
      </div>

    </section>
  );
}
