"use client";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "@/i18n/routing";

export default function CartDrawer() {
  const t = useTranslations("Cart");
  const tProducts = useTranslations("Products");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const router = useRouter();

  const { items, isOpen, closeCart, removeItem, incrementItem, decrementItem, totalPrice } =
    useCartStore();
  const total = totalPrice();

  const totalItemsCount = items.reduce((s, i) => s + i.quantity, 0);

  const getTranslatedProductName = (item: any) => {
    try {
      return tProducts(`names.${item.id}`);
    } catch {
      return item.name;
    }
  };

  const initialX = isRtl ? "-100%" : "100%";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            id="cart-backdrop"
            onClick={closeCart}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.7)",
              zIndex: 150,
              backdropFilter: "blur(4px)",
            }}
          />

          {/* Drawer */}
          <motion.div
            id="cart-drawer"
            initial={{ x: initialX }}
            animate={{ x: 0 }}
            exit={{ x: initialX }}
            transition={{ type: "spring", damping: 32, stiffness: 280 }}
            style={{
              position: "fixed",
              top: 0,
              insetInlineStart: "auto",
              insetInlineEnd: 0,
              bottom: 0,
              width: "min(440px, 100vw)",
              background: "#0D0018",
              borderInlineStart: "1px solid rgba(192,132,252,0.2)",
              zIndex: 160,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
        {/* Header */}
        <div
          style={{
            padding: "24px 28px",
            borderBottom: "1px solid rgba(192,132,252,0.1)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ textAlign: "start" }}>
            <h2
              style={{
                fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-bebas)",
                fontSize: isRtl ? 22 : 28,
                letterSpacing: "0.04em",
                color: "#fff",
                lineHeight: 1,
              }}
            >
              {t("title")}
            </h2>
            <span
              style={{
                fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
                fontSize: 10,
                color: "#9E9EBE",
                letterSpacing: "0.1em",
              }}
            >
              {t("itemsCount", { count: totalItemsCount })}
            </span>
          </div>
          <button
            id="cart-close"
            aria-label={t("close")}
            onClick={closeCart}
            style={{
              background: "none",
              border: "1px solid rgba(192,132,252,0.2)",
              borderRadius: 2,
              color: "#9E9EBE",
              cursor: "pointer",
              width: 36,
              height: 36,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              transition: "border-color 0.2s ease, color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#C084FC";
              e.currentTarget.style.color = "#C084FC";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(192,132,252,0.2)";
              e.currentTarget.style.color = "#9E9EBE";
            }}
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 28px" }}>
          {items.length === 0 ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "60%",
                gap: 16,
              }}
            >
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(158,158,190,0.3)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <p style={{ fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)", color: "#9E9EBE", fontSize: 14 }}>
                {t("empty")}
              </p>
              <button
                onClick={closeCart}
                style={{
                  padding: "10px 24px",
                  background: "transparent",
                  border: "1px solid rgba(192,132,252,0.3)",
                  borderRadius: 2,
                  color: "#C084FC",
                  fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                {t("continueShopping")}
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    gap: 16,
                    padding: "16px",
                    background: "rgba(192,132,252,0.04)",
                    border: "1px solid rgba(192,132,252,0.08)",
                    borderRadius: 2,
                  }}
                >
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: 2,
                      overflow: "hidden",
                      position: "relative",
                      flexShrink: 0,
                    }}
                  >
                    <Image src={item.image} alt={getTranslatedProductName(item)} fill sizes="72px" style={{ objectFit: "cover" }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0, textAlign: "start" }}>
                    <div
                      style={{
                        fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#fff",
                        marginBottom: 4,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {getTranslatedProductName(item)}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-jetbrains)",
                        fontSize: 10,
                        color: "#9E9EBE",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginBottom: 10,
                      }}
                    >
                      {tProducts(`filter.${item.category}`)}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      {/* Qty controls */}
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <button
                          onClick={() => decrementItem(item.id)}
                          style={{
                            width: 24,
                            height: 24,
                            border: "1px solid rgba(192,132,252,0.2)",
                            background: "none",
                            color: "#9E9EBE",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 14,
                            borderRadius: 1,
                          }}
                        >
                          −
                        </button>
                        <span
                          style={{
                            fontFamily: "var(--font-jetbrains)",
                            fontSize: 12,
                            color: "#fff",
                            width: 20,
                            textAlign: "center",
                          }}
                        >
                          {item.quantity.toLocaleString(locale)}
                        </span>
                        <button
                          onClick={() => incrementItem(item.id)}
                          style={{
                            width: 24,
                            height: 24,
                            border: "1px solid rgba(192,132,252,0.2)",
                            background: "none",
                            color: "#9E9EBE",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 14,
                            borderRadius: 1,
                          }}
                        >
                          +
                        </button>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span
                          style={{
                            fontFamily: "var(--font-jetbrains)",
                            fontSize: 14,
                            color: "#C084FC",
                            fontWeight: 700,
                          }}
                        >
                          ${(item.price * item.quantity).toLocaleString(locale, { useGrouping: false })}
                        </span>
                        <button
                          onClick={() => removeItem(item.id)}
                          style={{
                            background: "none",
                            border: "none",
                            color: "rgba(158,158,190,0.4)",
                            cursor: "pointer",
                            fontSize: 14,
                            transition: "color 0.2s ease",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#F0ABFC")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(158,158,190,0.4)")}
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            style={{
              padding: "24px 28px",
              borderTop: "1px solid rgba(192,132,252,0.1)",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            {/* Subtotal */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)", fontSize: 14, color: "#9E9EBE" }}>
                {t("subtotal")}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-jetbrains)",
                  fontSize: 20,
                  color: "#C084FC",
                  fontWeight: 700,
                }}
              >
                ${total.toLocaleString(locale, { useGrouping: false })}
              </span>
            </div>

            {/* Free shipping notice */}
            {total < 80 && (
              <div
                style={{
                  padding: "10px 16px",
                  background: "rgba(192,132,252,0.06)",
                  border: "1px solid rgba(192,132,252,0.12)",
                  borderRadius: 2,
                }}
              >
                <p
                  style={{
                    fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
                    fontSize: 10,
                    color: "#9E9EBE",
                    letterSpacing: "0.08em",
                    margin: 0,
                    textAlign: "start",
                  }}
                >
                  {t("freeShippingNotice", { amount: (80 - total).toLocaleString(locale, { useGrouping: false }) })}
                </p>
              </div>
            )}

            <button
              id="checkout-btn"
              onClick={() => {
                closeCart();
                router.push("/checkout");
              }}
              style={{
                width: "100%",
                padding: "18px",
                background: "#C084FC",
                border: "none",
                borderRadius: 2,
                color: "#08000F",
                fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#F0ABFC";
                e.currentTarget.style.boxShadow = "0 0 32px rgba(192,132,252,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#C084FC";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {t("checkout")}
            </button>
          </div>
        )}
      </motion.div>
    </>
  )}
</AnimatePresence>
  );
}
