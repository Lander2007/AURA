"use client";
import { useTranslations } from "next-intl";

export default function MarqueeTicker() {
  const t = useTranslations("Marquee");

  const items = [
    t("freeShipping"),
    t("newDrop"),
    t("returns30Day"),
    t("builtForElite"),
    t("freeShipping"),
    t("newDrop"),
    t("returns30Day"),
    t("builtForElite"),
    t("freeShipping"),
    t("newDrop"),
    t("returns30Day"),
    t("builtForElite")
  ];

  return (
    <div
      style={{
        background: "#130020",
        borderTop: "1px solid rgba(192,132,252,0.3)",
        borderBottom: "1px solid rgba(192,132,252,0.3)",
        overflow: "hidden",
        padding: "12px 0",
        position: "relative",
        zIndex: 5,
      }}
    >
      <div className="marquee-track">
        {items.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: "var(--font-jetbrains)",
              fontSize: 12,
              color: "#C084FC",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              padding: "0 32px",
              whiteSpace: "nowrap",
              display: "inline-flex",
              alignItems: "center",
              gap: 32,
            }}
          >
            {item}
            <span
              style={{
                display: "inline-block",
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: "rgba(192,132,252,0.4)",
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
