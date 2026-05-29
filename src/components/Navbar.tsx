"use client";
import { useState, useEffect, useRef } from "react";
import { useCartStore } from "@/store/cartStore";
import { products } from "@/data/products";
import { useAuthStore } from "@/store/authStore";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";

function HamburgerIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <div
      style={{
        width: 18,
        height: 14,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        cursor: "pointer",
      }}
    >
      <motion.span
        animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{
          display: "block",
          width: 18,
          height: 2,
          backgroundColor: "currentColor",
          borderRadius: 1,
          transformOrigin: "center",
        }}
      />
      <motion.span
        animate={isOpen ? { opacity: 0, scale: 0.6 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.15 }}
        style={{
          display: "block",
          width: 12,
          height: 2,
          backgroundColor: "currentColor",
          borderRadius: 1,
        }}
      />
      <motion.span
        animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{
          display: "block",
          width: 18,
          height: 2,
          backgroundColor: "currentColor",
          borderRadius: 1,
          transformOrigin: "center",
        }}
      />
    </div>
  );
}

export default function Navbar() {
  const t = useTranslations("Navbar");
  const tProducts = useTranslations("Products");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [accountOpen, setAccountOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const totalCount = useCartStore((s) => s.totalCount());
  const openCart = useCartStore((s) => s.openCart);
  const addItem = useCartStore((s) => s.addItem);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const overlayRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: t("shop"), href: "#products" },
    { label: t("collections"), href: "#categories" },
    { label: t("athletes"), href: "#testimonials" },
    { label: t("about"), href: "#stats" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen || searchOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setSearchQuery("");
      }
    };
    if (searchOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen]);

  const toggleLanguage = () => {
    const nextLocale = locale === "en" ? "ar" : "en";
    router.replace(pathname, { locale: nextLocale });
  };

  const getTranslatedProductName = (product: any) => {
    try {
      return tProducts(`names.${product.id}`);
    } catch {
      return product.name;
    }
  };

  const filteredProducts = searchQuery
    ? products.filter((p) => {
        const nameEn = p.name.toLowerCase();
        let nameAr = "";
        try { nameAr = tProducts(`names.${p.id}`); } catch {}
        return nameEn.includes(searchQuery.toLowerCase()) || nameAr.includes(searchQuery);
      })
    : [];

  return (
    <>
      <nav
        id="navbar"
        style={{
          position: "fixed",
          top: mobileOpen ? 0 : scrolled ? 16 : 28,
          left: 0,
          right: 0,
          margin: "0 auto",
          width: mobileOpen ? "100%" : "calc(100% - 48px)",
          maxWidth: mobileOpen ? "100%" : scrolled ? 1100 : 1300,
          zIndex: 250,
          transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo Pod */}
          <motion.div
            style={{
              pointerEvents: "auto",
              background: mobileOpen ? "transparent" : scrolled ? "rgba(13, 0, 28, 0.85)" : "rgba(8, 0, 15, 0.55)",
              backdropFilter: mobileOpen ? "none" : "blur(24px)",
              border: mobileOpen ? "none" : scrolled ? "1px solid rgba(192, 132, 252, 0.25)" : "1px solid rgba(192, 132, 252, 0.12)",
              borderRadius: mobileOpen ? 0 : 24,
              height: 48,
              display: "flex",
              alignItems: "center",
              padding: "0 20px",
              boxShadow: mobileOpen ? "none" : scrolled ? "0 12px 36px rgba(0, 0, 0, 0.55), 0 0 20px rgba(192, 132, 252, 0.1)" : "0 4px 20px rgba(0, 0, 0, 0.2)",
              transition: "all 0.4s ease",
            }}
          >
            <motion.a
              href="/"
              whileHover={{
                scale: 1.03,
                textShadow: "0 0 25px rgba(192,132,252,0.9), 0 0 45px rgba(192,132,252,0.5)",
              }}
              style={{
                fontFamily: "var(--font-bebas)",
                fontSize: 26,
                color: "#fff",
                textDecoration: "none",
                letterSpacing: "0.05em",
                textShadow: "0 0 15px rgba(192,132,252,0.6)",
                lineHeight: 1,
              }}
            >
              AURA
            </motion.a>
          </motion.div>

          {/* Links Pod (desktop center) */}
          <motion.div
            className="hidden-mobile"
            style={{
              pointerEvents: "auto",
              background: scrolled ? "rgba(13, 0, 28, 0.85)" : "rgba(8, 0, 15, 0.55)",
              backdropFilter: "blur(24px)",
              border: scrolled ? "1px solid rgba(192, 132, 252, 0.25)" : "1px solid rgba(192, 132, 252, 0.12)",
              borderRadius: 24,
              height: 48,
              display: "flex",
              alignItems: "center",
              padding: "0 8px",
              boxShadow: scrolled ? "0 12px 36px rgba(0, 0, 0, 0.55), 0 0 20px rgba(192, 132, 252, 0.1)" : "0 4px 20px rgba(0, 0, 0, 0.2)",
              transition: "all 0.4s ease",
              gap: 2,
            }}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {navLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => setHoveredIndex(index)}
                style={{
                  position: "relative",
                  padding: "6px 14px",
                  borderRadius: 16,
                  fontFamily: "var(--font-outfit)",
                  fontSize: 12,
                  fontWeight: 500,
                  color: hoveredIndex === index ? "#fff" : "rgba(255, 255, 255, 0.65)",
                  textDecoration: "none",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  transition: "color 0.25s ease",
                }}
              >
                {hoveredIndex === index && (
                  <motion.div
                    layoutId="nav-highlight"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(135deg, rgba(192, 132, 252, 0.12) 0%, rgba(240, 171, 252, 0.04) 100%)",
                      border: "1px solid rgba(192, 132, 252, 0.2)",
                      borderRadius: 16,
                      zIndex: -1,
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </a>
            ))}
          </motion.div>

          {/* Actions Pod */}
          <motion.div
            style={{
              pointerEvents: "auto",
              background: mobileOpen ? "transparent" : scrolled ? "rgba(13, 0, 28, 0.85)" : "rgba(8, 0, 15, 0.55)",
              backdropFilter: mobileOpen ? "none" : "blur(24px)",
              border: mobileOpen ? "none" : scrolled ? "1px solid rgba(192, 132, 252, 0.25)" : "1px solid rgba(192, 132, 252, 0.12)",
              borderRadius: mobileOpen ? 0 : 24,
              height: 48,
              display: "flex",
              alignItems: "center",
              padding: "0 12px",
              boxShadow: mobileOpen ? "none" : scrolled ? "0 12px 36px rgba(0, 0, 0, 0.55), 0 0 20px rgba(192, 132, 252, 0.1)" : "0 4px 20px rgba(0, 0, 0, 0.2)",
              transition: "all 0.4s ease",
              gap: 8,
            }}
          >
            {/* Language Switcher */}
            <motion.button
              id="lang-btn"
              aria-label="Toggle Language"
              onClick={toggleLanguage}
              whileHover={{ scale: 1.1, color: "#C084FC" }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "rgba(255, 255, 255, 0.65)",
                transition: "color 0.2s ease",
                padding: 6,
                display: "flex",
                fontFamily: "var(--font-jetbrains)",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.08em",
              }}
            >
              {locale === "en" ? "العربية" : "EN"}
            </motion.button>

            {/* Search */}
            <motion.button
              id="search-btn"
              aria-label={t("search")}
              onClick={() => setSearchOpen(true)}
              whileHover={{ scale: 1.1, color: "#C084FC" }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "rgba(255, 255, 255, 0.65)",
                transition: "color 0.2s ease",
                padding: 6,
                display: "flex",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </motion.button>

            {/* Cart */}
            <motion.button
              id="cart-btn"
              aria-label={t("openCart")}
              onClick={openCart}
              whileHover={{ scale: 1.1, color: "#C084FC" }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "rgba(255, 255, 255, 0.65)",
                transition: "color 0.2s ease",
                padding: 6,
                position: "relative",
                display: "flex",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <AnimatePresence mode="popLayout">
                {totalCount > 0 && (
                  <motion.span
                    key={totalCount}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                    style={{
                      position: "absolute",
                      top: -1,
                      right: -1,
                      background: "#C084FC",
                      color: "#08000F",
                      borderRadius: "50%",
                      width: 14,
                      height: 14,
                      fontSize: 8,
                      fontFamily: "var(--font-jetbrains)",
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 0 8px rgba(192, 132, 252, 0.6)",
                    }}
                  >
                    {totalCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Account avatar */}
            <div ref={accountRef} style={{ position: "relative" }}>
              <motion.button
                id="account-btn"
                aria-label={t("account")}
                onClick={() => setAccountOpen(!accountOpen)}
                whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(192, 132, 252, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #C084FC, #7C3AED)",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 10,
                  fontFamily: "var(--font-outfit)",
                  color: "#fff",
                  fontWeight: 600,
                  boxShadow: "0 0 8px rgba(192, 132, 252, 0.2)",
                  transition: "box-shadow 0.3s ease",
                  overflow: "hidden",
                  padding: 0,
                }}
              >
                {user?.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  user?.name ? user.name.charAt(0).toUpperCase() : "A"
                )}
              </motion.button>

              <AnimatePresence>
                {accountOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    style={{
                      position: "absolute",
                      top: 38,
                      insetInlineEnd: 0,
                      width: 220,
                      background: "rgba(19, 0, 32, 0.95)",
                      backdropFilter: "blur(20px)",
                      border: "1px solid rgba(192, 132, 252, 0.2)",
                      borderRadius: 12,
                      padding: "16px 8px",
                      boxShadow: "0 24px 48px rgba(0,0,0,0.65), 0 0 32px rgba(192,132,252,0.06)",
                      zIndex: 110,
                      pointerEvents: "auto",
                    }}
                  >
                    <div style={{ padding: "0 12px 12px 12px", borderBottom: "1px solid rgba(192,132,252,0.1)" }}>
                      <p style={{ fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, color: "#fff", margin: 0, textAlign: "start" }}>{user?.name || t("memberProfile")}</p>
                      <p style={{ fontFamily: "var(--font-jetbrains)", fontSize: 10, color: "#9E9EBE", margin: "4px 0 0 0", textAlign: "start" }}>{user?.email || "member@aura.fit"}</p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 8 }}>
                      {[
                        { key: "myProfile", label: t("myProfile") },
                        { key: "orderHistory", label: t("orderHistory") },
                        { key: "wishlist", label: t("wishlist") },
                        { key: "settings", label: t("settings") }
                      ].map((item) => (
                        <button
                          key={item.key}
                          style={{
                            width: "100%",
                            textAlign: "start",
                            background: "none",
                            border: "none",
                            padding: "8px 12px",
                            borderRadius: 6,
                            fontFamily: "var(--font-outfit)",
                            fontSize: 13,
                            color: "#9E9EBE",
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = "rgba(192,132,252,0.08)";
                            e.currentTarget.style.color = "#C084FC";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "none";
                            e.currentTarget.style.color = "#9E9EBE";
                          }}
                        >
                          {item.label}
                        </button>
                      ))}
                      <div style={{ height: 1, background: "rgba(192,132,252,0.1)", margin: "4px 0" }} />
                      <button
                        onClick={logout}
                        style={{
                          width: "100%",
                          textAlign: "start",
                          background: "none",
                          border: "none",
                          padding: "8px 12px",
                          borderRadius: 6,
                          fontFamily: "var(--font-outfit)",
                          fontSize: 13,
                          color: "#EF4444",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "rgba(239,68,68,0.08)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "none";
                        }}
                      >
                        {t("signOut")}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Hamburger (mobile) */}
            <button
              id="hamburger-btn"
              aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
              className="show-mobile"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#9E9EBE",
                display: "none",
                padding: 4,
                alignItems: "center",
                justifyContent: "center",
                zIndex: 260,
              }}
            >
              <HamburgerIcon isOpen={mobileOpen} />
            </button>
          </motion.div>
        </div>
      </nav>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={overlayRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              zIndex: 200,
              background: "#08000F",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 30,
              overflow: "hidden",
            }}
          >
            {navLinks.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  fontFamily: "var(--font-bebas)",
                  fontSize: "max(40px, 5vh)",
                  color: "#fff",
                  textDecoration: "none",
                  letterSpacing: "-0.02em",
                  opacity: 0,
                  animation: `fade-up 0.5s ease ${i * 0.08 + 0.1}s forwards`,
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C084FC")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
              >
                {link.label}
              </a>
            ))}

            {/* Mobile Language Switcher */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                toggleLanguage();
                setMobileOpen(false);
              }}
              style={{
                fontFamily: "var(--font-bebas)",
                fontSize: "max(32px, 4vh)",
                color: "#C084FC",
                textDecoration: "none",
                letterSpacing: "0.05em",
                opacity: 0,
                animation: `fade-up 0.5s ease ${navLinks.length * 0.08 + 0.1}s forwards`,
                transition: "color 0.2s ease",
                textShadow: "0 0 10px rgba(192, 132, 252, 0.4)",
              }}
            >
              {locale === "en" ? "العربية" : "English"}
            </a>

            {/* Radial glow */}
            <div style={{
              position: "absolute",
              width: 500,
              height: 500,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(192,132,252,0.06) 0%, transparent 75%)",
              pointerEvents: "none",
              zIndex: -1,
            }} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 300,
              background: "rgba(8, 0, 15, 0.96)",
              backdropFilter: "blur(30px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "120px 32px 32px 32px",
            }}
          >
            <div style={{ maxWidth: 800, width: "100%", position: "relative", pointerEvents: "auto" }}>
              {/* Close btn */}
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
                style={{
                  position: "absolute",
                  top: -60,
                  insetInlineEnd: 0,
                  background: "none",
                  border: "none",
                  color: "#9E9EBE",
                  fontFamily: "var(--font-jetbrains)",
                  fontSize: 12,
                  letterSpacing: "0.1em",
                  cursor: "pointer",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C084FC")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#9E9EBE")}
              >
                {t("closeSearch")}
              </button>

              <div style={{ position: "relative", width: "100%" }}>
                <input
                  type="text"
                  placeholder={t("searchPlaceholder")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    borderBottom: "2px solid rgba(192, 132, 252, 0.3)",
                    fontFamily: locale === "ar" ? "var(--font-cairo)" : "var(--font-bebas)",
                    fontSize: "clamp(32px, 5vw, 56px)",
                    color: "#fff",
                    outline: "none",
                    padding: "12px 0",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    textAlign: "start",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: searchQuery ? "100%" : "0%",
                    height: 2,
                    background: "linear-gradient(90deg, #C084FC, #F0ABFC)",
                    transition: "width 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
                  }}
                />
              </div>

              {/* Quick suggestions or results */}
              <div style={{ marginTop: 40 }}>
                {searchQuery ? (
                  <div>
                    <h4 style={{ fontFamily: "var(--font-jetbrains)", fontSize: 11, color: "#C084FC", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 20, textAlign: "start" }}>
                      {t("searchResults", { count: filteredProducts.length })}
                    </h4>
                    {filteredProducts.length > 0 ? (
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
                        {filteredProducts.map((product) => (
                          <div
                            key={product.id}
                            style={{
                              background: "#130020",
                              border: "1px solid rgba(192, 132, 252, 0.1)",
                              borderRadius: 4,
                              padding: 12,
                              display: "flex",
                              gap: 16,
                              alignItems: "center",
                              cursor: "pointer",
                              transition: "all 0.2s ease",
                            }}
                            onClick={() => {
                              addItem({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                image: product.image,
                                category: product.category,
                              });
                              setSearchOpen(false);
                              setSearchQuery("");
                              openCart();
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.borderColor = "rgba(192, 132, 252, 0.4)";
                              e.currentTarget.style.transform = "translateY(-2px)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.borderColor = "rgba(192, 132, 252, 0.1)";
                              e.currentTarget.style.transform = "translateY(0)";
                            }}
                          >
                            <img
                              src={product.image}
                              alt={getTranslatedProductName(product)}
                              style={{ width: 50, height: 50, objectFit: "cover", borderRadius: 2 }}
                            />
                            <div style={{ textAlign: "start" }}>
                              <p style={{ fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, color: "#fff", margin: 0 }}>{getTranslatedProductName(product)}</p>
                              <p style={{ fontFamily: "var(--font-jetbrains)", fontSize: 11, color: "#C084FC", margin: "4px 0 0 0" }}>${product.price}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p style={{ fontFamily: "var(--font-outfit)", fontSize: 15, color: "#9E9EBE", textAlign: "start" }}>{t("noResults")}</p>
                    )}
                  </div>
                ) : (
                  <div>
                    <h4 style={{ fontFamily: "var(--font-jetbrains)", fontSize: 11, color: "#9E9EBE", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 16, textAlign: "start" }}>
                      {t("trendingSearches")}
                    </h4>
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                      {["Jacket", "Shoe", "Shorts", "Crop Top", "Accessories"].map((term) => (
                        <button
                          key={term}
                          onClick={() => setSearchQuery(term)}
                          style={{
                            background: "rgba(192, 132, 252, 0.05)",
                            border: "1px solid rgba(192, 132, 252, 0.15)",
                            borderRadius: 20,
                            padding: "6px 16px",
                            fontFamily: "var(--font-outfit)",
                            fontSize: 12,
                            color: "#fff",
                            cursor: "pointer",
                            transition: "all 0.2s",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = "rgba(192, 132, 252, 0.15)";
                            e.currentTarget.style.borderColor = "#C084FC";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "rgba(192, 132, 252, 0.05)";
                            e.currentTarget.style.borderColor = "rgba(192, 132, 252, 0.15)";
                          }}
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
