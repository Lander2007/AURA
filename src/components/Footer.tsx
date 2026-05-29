"use client";
import { useLocale, useTranslations } from "next-intl";

const shopLinks = [
  "Running", "Training", "Yoga", "Outdoors", "Footwear", "Accessories", "New Arrivals", "Sale"
];
const helpLinks = ["Size Guide", "Returns", "Shipping", "FAQ", "Contact Us", "Sustainability"];
const socialLinks = [
  {
    name: "Instagram",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
    href: "#",
  },
  {
    name: "TikTok",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.83 1.55V6.79a4.85 4.85 0 01-1.06-.1z" />
      </svg>
    ),
    href: "#",
  },
  {
    name: "YouTube",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.54C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
      </svg>
    ),
    href: "#",
  },
  {
    name: "X (Twitter)",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    href: "#",
  },
];

export default function Footer() {
  const t = useTranslations("Footer");
  const tCategories = useTranslations("Categories");
  const tProducts = useTranslations("Products");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const currentYear = new Date().getFullYear();

  const getLinkText = (link: string) => {
    try {
      if (link === "Running" || link === "Training" || link === "Yoga" || link === "Outdoors") {
        return tCategories(link);
      }
      if (link === "Footwear" || link === "Accessories") {
        return tProducts(`filter.${link}`);
      }
      return t(link);
    } catch {
      return link;
    }
  };

  const getBottomLinkText = (link: string) => {
    if (link === "Privacy Policy") return t("privacyPolicy");
    if (link === "Terms of Service") return t("termsOfService");
    if (link === "Cookie Settings") return t("cookieSettings");
    return link;
  };

  return (
    <footer
      id="footer"
      style={{
        background: "#04000a",
        borderTop: "1px solid rgba(192,132,252,0.1)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ghost AURA watermark */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: -20,
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(120px, 20vw, 240px)",
          color: "rgba(192,132,252,0.03)",
          letterSpacing: "-0.04em",
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        AURA
      </div>

      {/* Footer content */}
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: "80px 32px 48px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: 64,
            marginBottom: 64,
          }}
          className="footer-grid"
        >
          {/* Col 1: Brand */}
          <div style={{ textAlign: "start" }}>
            <div
              style={{
                fontFamily: "var(--font-bebas)",
                fontSize: 48,
                color: "#fff",
                letterSpacing: "0.04em",
                textShadow: "0 0 20px rgba(192,132,252,0.5)",
                marginBottom: 16,
                lineHeight: 1,
              }}
            >
              AURA
            </div>
            <p
              style={{
                fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                fontSize: 13,
                color: "#9E9EBE",
                lineHeight: 1.8,
                maxWidth: 280,
                marginBottom: 24,
              }}
            >
              {t("brandDesc")}
            </p>
            <span
              style={{
                fontFamily: "var(--font-jetbrains)",
                fontSize: 10,
                color: "rgba(158,158,190,0.4)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              {t("motto")}
            </span>
          </div>

          {/* Col 2: Shop */}
          <div style={{ textAlign: "start" }}>
            <h3
              style={{
                fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                fontSize: 11,
                fontWeight: 700,
                color: "#fff",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              {t("colShop")}
            </h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12, padding: 0 }}>
              {shopLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    style={{
                      fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                      fontSize: 13,
                      color: "#9E9EBE",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#C084FC")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#9E9EBE")}
                  >
                    {getLinkText(link)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Help */}
          <div style={{ textAlign: "start" }}>
            <h3
              style={{
                fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                fontSize: 11,
                fontWeight: 700,
                color: "#fff",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              {t("colHelp")}
            </h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12, padding: 0 }}>
              {helpLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    style={{
                      fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                      fontSize: 13,
                      color: "#9E9EBE",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#C084FC")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#9E9EBE")}
                  >
                    {getLinkText(link)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Follow */}
          <div style={{ textAlign: "start" }}>
            <h3
              style={{
                fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                fontSize: 11,
                fontWeight: 700,
                color: "#fff",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              {t("colFollow")}
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  id={`social-${s.name.toLowerCase().replace(/[^a-z]/g, "")}`}
                  aria-label={s.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    color: "rgba(158,158,190,0.5)",
                    textDecoration: "none",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C084FC")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(158,158,190,0.5)")}
                >
                  {s.icon}
                  <span
                    style={{
                      fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                      fontSize: 13,
                    }}
                  >
                    {s.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(192,132,252,0.08)",
            paddingTop: 32,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <p
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
              fontSize: 10,
              color: "rgba(158,158,190,0.35)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            {t("rightsReserved", { year: currentYear })}
          </p>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
                  fontSize: 10,
                  color: "rgba(158,158,190,0.35)",
                  textDecoration: "none",
                  letterSpacing: "0.08em",
                  transition: "color 0.2s ease",
                  textTransform: "uppercase",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C084FC")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(158,158,190,0.35)")}
              >
                {getBottomLinkText(link)}
              </a>
            ))}
          </div>
        </div>
      </div>

    </footer>
  );
}
