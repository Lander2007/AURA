"use client";
import Image from "next/image";
import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { products, type ProductCategory } from "@/data/products";
import { useFilterStore } from "@/store/filterStore";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";

const badgeColors: Record<string, { bg: string; color: string }> = {
  NEW:        { bg: "rgba(192,132,252,0.15)", color: "#C084FC" },
  BESTSELLER: { bg: "rgba(240,171,252,0.15)", color: "#F0ABFC" },
  "LOW STOCK": { bg: "rgba(251,191,36,0.15)", color: "#FBB024" },
};

const filterOptions: (ProductCategory | "All")[] = [
  "All", "Running", "Training", "Footwear", "Accessories", "Yoga",
];

function WishlistHeart({ id }: { id: string }) {
  const [liked, setLiked] = useState(false);

  return (
    <motion.button
      id={`wishlist-${id}`}
      aria-label="Add to wishlist"
      onClick={(e) => {
        e.preventDefault();
        setLiked(!liked);
      }}
      whileTap={{ scale: 0.8 }}
      whileHover={{ scale: 1.1, backgroundColor: "rgba(8,0,15,0.85)" }}
      style={{
        position: "absolute",
        top: 12,
        insetInlineEnd: 12,
        background: "rgba(8,0,15,0.6)",
        border: "none",
        borderRadius: "50%",
        width: 32,
        height: 32,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        transition: "background 0.2s ease, border-color 0.2s ease",
        zIndex: 2,
        outline: "none",
      }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill={liked ? "#C084FC" : "none"}
        stroke={liked ? "#C084FC" : "#9E9EBE"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          transition: "fill 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), stroke 0.3s ease, transform 0.2s ease",
          transform: liked ? "scale(1.2)" : "scale(1)",
        }}
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </motion.button>
  );
}

export default function ProductGrid() {
  const t = useTranslations("Products");
  const locale = useLocale();
  const isRtl = locale === "ar";

  const active = useFilterStore((s) => s.activeCategory);
  const setActive = useFilterStore((s) => s.setActiveCategory);
  const addItem = useCartStore((s) => s.addItem);

  const filtered =
    active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <section
      id="products"
      style={{
        background: "linear-gradient(180deg, #08000F 0%, #0a0015 50%, #08000F 100%)",
        padding: "120px 0",
      }}
    >
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 32px" }}>
        {/* Section heading */}
        <div className="reveal" style={{ marginBottom: 56, textAlign: "start" }}>
          <h2
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-bebas)",
              fontSize: isRtl ? "clamp(36px, 5vw, 64px)" : "clamp(48px, 7vw, 80px)",
              letterSpacing: isRtl ? "0" : "-0.02em",
              color: "#fff",
              lineHeight: 1,
              position: "relative",
              display: "inline-block",
            }}
          >
            {t("heading")}
            <span
              style={{
                position: "absolute",
                bottom: -4,
                insetInlineStart: 0,
                width: "40%",
                height: 2,
                background: "linear-gradient(90deg, #C084FC, transparent)",
              }}
            />
          </h2>
        </div>

        {/* Filter chips */}
        <div
          className="reveal"
          style={{ display: "flex", gap: 8, marginBottom: 48, flexWrap: "wrap", justifyContent: "flex-start" }}
        >
          {filterOptions.map((opt) => (
            <button
              key={opt}
              id={`filter-${opt.toLowerCase()}`}
              onClick={() => setActive(opt)}
              style={{
                padding: "8px 20px",
                borderRadius: 24,
                border: "1px solid",
                borderColor: active === opt ? "#C084FC" : "rgba(158,158,190,0.2)",
                background: active === opt ? "rgba(192,132,252,0.12)" : "transparent",
                color: active === opt ? "#C084FC" : "#9E9EBE",
                fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
                fontSize: 11,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                if (active !== opt) {
                  e.currentTarget.style.borderColor = "rgba(192,132,252,0.4)";
                  e.currentTarget.style.color = "#C084FC";
                }
              }}
              onMouseLeave={(e) => {
                if (active !== opt) {
                  e.currentTarget.style.borderColor = "rgba(158,158,190,0.2)";
                  e.currentTarget.style.color = "#9E9EBE";
                }
              }}
            >
              {t(`filter.${opt}`)}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
          }}
          className="product-grid-cols"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => {
              const localizedName = t(`names.${product.id}`);

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{
                    layout: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.25 },
                    scale: { duration: 0.25 }
                  }}
                  key={product.id}
                  id={`product-${product.id}`}
                  className="product-card reveal"
                  style={{
                    background: "#0D0018",
                    borderRadius: 4,
                    overflow: "hidden",
                    border: "1px solid rgba(192,132,252,0.08)",
                    cursor: "pointer",
                    position: "relative",
                  }}
                  whileHover={{
                    y: -6,
                    scale: 1.01,
                    boxShadow: "0 0 0 1px rgba(192,132,252,0.3), 0 24px 48px rgba(0,0,0,0.5)",
                    borderColor: "rgba(192,132,252,0.25)",
                  }}
                >
                  {/* Image container */}
                  <div style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden" }}>
                    <Image
                      src={product.image}
                      alt={localizedName}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="product-img"
                      style={{
                        objectFit: "cover",
                        transition: "transform 0.6s ease",
                      }}
                    />

                    {/* Violet vignette edges */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "radial-gradient(ellipse at center, transparent 50%, rgba(192,132,252,0.08) 100%)",
                        pointerEvents: "none",
                      }}
                    />

                    {/* Add to cart hover overlay */}
                    <div
                      className="add-to-cart-overlay"
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: "16px",
                        background: "#C084FC",
                      }}
                    >
                      <button
                        id={`add-to-cart-${product.id}`}
                        onClick={() =>
                          addItem({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.image,
                            category: product.category,
                          })
                        }
                        style={{
                          width: "100%",
                          background: "none",
                          border: "none",
                          color: "#08000F",
                          fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                          fontSize: 13,
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          cursor: "pointer",
                        }}
                      >
                        {t("addToCart")}
                      </button>
                    </div>

                    {/* Badge (logical insetInlineStart) */}
                    {product.badge && (
                      <div
                        style={{
                          position: "absolute",
                          top: 12,
                          insetInlineStart: 12,
                          padding: "4px 10px",
                          borderRadius: 2,
                          background: badgeColors[product.badge]?.bg,
                          fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
                          fontSize: 9,
                          letterSpacing: "0.12em",
                          color: badgeColors[product.badge]?.color,
                          textTransform: "uppercase",
                          zIndex: 2,
                        }}
                      >
                        {t(`badge.${product.badge}`)}
                      </div>
                    )}

                    <WishlistHeart id={product.id} />
                  </div>

                  {/* Product info */}
                  <div style={{ padding: "20px", textAlign: "start" }}>
                    <div
                      style={{
                        fontFamily: "var(--font-jetbrains)",
                        fontSize: 9,
                        color: "#9E9EBE",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        marginBottom: 6,
                      }}
                    >
                      {t(`filter.${product.category}`)}
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: 15,
                        fontWeight: 500,
                        color: "#fff",
                        marginBottom: 10,
                      }}
                    >
                      {localizedName}
                    </h3>
                    <div
                      style={{
                        fontFamily: "var(--font-jetbrains)",
                        fontSize: 16,
                        color: "#C084FC",
                        fontWeight: 700,
                      }}
                    >
                      ${product.price}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

    </section>
  );
}
