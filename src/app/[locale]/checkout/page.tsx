"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useCartStore } from "@/store/cartStore";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface CheckoutFormData {
  fullName: string;
  address: string;
  city: string;
  zip: string;
  phone: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

export default function CheckoutPage() {
  const t = useTranslations("Checkout");
  const tProducts = useTranslations("Products");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const router = useRouter();

  useEffect(() => {
    document.title = locale === "ar" ? "إتمام الشراء | AURA" : "Checkout | AURA";
  }, [locale]);

  const { items, totalPrice, clearCart } = useCartStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderId, setOrderId] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>();

  const subtotal = totalPrice();
  const shippingCost = subtotal >= 80 ? 0 : 9.99;
  const total = subtotal + shippingCost;

  const getTranslatedProductName = (item: any) => {
    try {
      return tProducts(`names.${item.id}`);
    } catch {
      return item.name;
    }
  };

  const onSubmit = async (data: CheckoutFormData) => {
    setIsSubmitting(true);
    // Simulate API request delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // Generate a random order ID
    const randomId = "AUR-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(randomId);
    setIsSubmitting(false);
    setOrderConfirmed(true);
    clearCart();
  };

  // If cart is empty and order is not confirmed, show empty cart message
  if (items.length === 0 && !orderConfirmed) {
    return (
      <div
        style={{
          background: "#08000F",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 24px",
          color: "#fff",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            maxWidth: 500,
            width: "100%",
            textAlign: "center",
            background: "rgba(19, 0, 32, 0.6)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(192, 132, 252, 0.15)",
            borderRadius: 8,
            padding: "48px 32px",
            boxShadow: "0 24px 48px rgba(0,0,0,0.5)",
          }}
        >
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#C084FC"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ marginBottom: 24, filter: "drop-shadow(0 0 8px rgba(192,132,252,0.4))" }}
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <h1
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-bebas)",
              fontSize: isRtl ? 24 : 32,
              marginBottom: 16,
              letterSpacing: isRtl ? "0" : "0.05em",
            }}
          >
            {t("title")}
          </h1>
          <p
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
              fontSize: 14,
              color: "#9E9EBE",
              lineHeight: 1.6,
              marginBottom: 32,
            }}
          >
            {t("emptyCart")}
          </p>
          <button
            onClick={() => router.push("/")}
            style={{
              width: "100%",
              padding: "16px",
              background: "linear-gradient(135deg, #C084FC 0%, #7C3AED 100%)",
              border: "none",
              borderRadius: 2,
              color: "#fff",
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: "pointer",
              boxShadow: "0 0 20px rgba(192,132,252,0.3)",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 0 30px rgba(192,132,252,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 0 20px rgba(192,132,252,0.3)";
            }}
          >
            {t("goBack")}
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#08000F",
        minHeight: "100vh",
        color: "#fff",
        padding: "80px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background ambient glows */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          left: isRtl ? "auto" : "70%",
          right: isRtl ? "70%" : "auto",
          width: "50vw",
          height: "50vw",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(192,132,252,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          left: isRtl ? "70%" : "-10%",
          right: isRtl ? "-10%" : "70%",
          width: "40vw",
          height: "40vw",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(240,171,252,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <AnimatePresence mode="wait">
          {!orderConfirmed ? (
            <motion.div
              key="checkout-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              {/* Back Link */}
              <button
                onClick={() => router.push("/")}
                style={{
                  background: "none",
                  border: "none",
                  color: "#9E9EBE",
                  fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
                  fontSize: 12,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 32,
                  padding: 0,
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C084FC")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#9E9EBE")}
              >
                {isRtl ? "← العودة للمتجر" : "← BACK TO SHOP"}
              </button>

              <h1
                style={{
                  fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-bebas)",
                  fontSize: isRtl ? "clamp(32px, 5vw, 48px)" : "clamp(48px, 6vw, 64px)",
                  letterSpacing: isRtl ? "0" : "0.04em",
                  marginBottom: 48,
                  textAlign: "start",
                  borderBottom: "1px solid rgba(192,132,252,0.15)",
                  paddingBottom: 16,
                }}
              >
                {t("title")}
              </h1>

              {/* Checkout Two-Column Layout */}
              <form onSubmit={handleSubmit(onSubmit)}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1.5fr 1fr",
                    gap: 40,
                  }}
                  className="feature-grid" // Reuses layout logic to collapse on tablet/mobile
                >
                  {/* Left Column - Shipping & Payment Details */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                    
                    {/* Shipping Address */}
                    <div
                      style={{
                        background: "rgba(19, 0, 32, 0.4)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(192, 132, 252, 0.1)",
                        borderRadius: 4,
                        padding: 32,
                        textAlign: "start",
                      }}
                    >
                      <h2
                        style={{
                          fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                          fontSize: 18,
                          fontWeight: 600,
                          color: "#C084FC",
                          marginBottom: 24,
                        }}
                      >
                        {t("shippingHeading")}
                      </h2>
                      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                        {/* Full Name */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                          <label style={{ fontSize: 11, fontFamily: "var(--font-jetbrains)", color: "#9E9EBE", textTransform: "uppercase", letterSpacing: "0.15em" }}>
                            {t("fullName")} *
                          </label>
                          <input
                            type="text"
                            placeholder={t("fullNamePlaceholder")}
                            {...register("fullName", { required: true })}
                            style={{
                              padding: "14px 16px",
                              background: "rgba(8, 0, 15, 0.6)",
                              border: `1px solid ${errors.fullName ? "#EF4444" : "rgba(192, 132, 252, 0.2)"}`,
                              borderRadius: 2,
                              color: "#fff",
                              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                              fontSize: 13,
                              outline: "none",
                              transition: "border-color 0.2s ease",
                            }}
                            onFocus={(e) => { if (!errors.fullName) e.target.style.borderColor = "#C084FC"; }}
                            onBlur={(e) => { if (!errors.fullName) e.target.style.borderColor = "rgba(192, 132, 252, 0.2)"; }}
                          />
                          {errors.fullName && <span style={{ color: "#EF4444", fontSize: 10 }}>{t("requiredField")}</span>}
                        </div>

                        {/* Street Address */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                          <label style={{ fontSize: 11, fontFamily: "var(--font-jetbrains)", color: "#9E9EBE", textTransform: "uppercase", letterSpacing: "0.15em" }}>
                            {t("address")} *
                          </label>
                          <input
                            type="text"
                            placeholder={t("addressPlaceholder")}
                            {...register("address", { required: true })}
                            style={{
                              padding: "14px 16px",
                              background: "rgba(8, 0, 15, 0.6)",
                              border: `1px solid ${errors.address ? "#EF4444" : "rgba(192, 132, 252, 0.2)"}`,
                              borderRadius: 2,
                              color: "#fff",
                              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                              fontSize: 13,
                              outline: "none",
                              transition: "border-color 0.2s ease",
                            }}
                            onFocus={(e) => { if (!errors.address) e.target.style.borderColor = "#C084FC"; }}
                            onBlur={(e) => { if (!errors.address) e.target.style.borderColor = "rgba(192, 132, 252, 0.2)"; }}
                          />
                          {errors.address && <span style={{ color: "#EF4444", fontSize: 10 }}>{t("requiredField")}</span>}
                        </div>

                        {/* Two columns: City & ZIP */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                            <label style={{ fontSize: 11, fontFamily: "var(--font-jetbrains)", color: "#9E9EBE", textTransform: "uppercase", letterSpacing: "0.15em" }}>
                              {t("city")} *
                            </label>
                            <input
                              type="text"
                              placeholder={t("cityPlaceholder")}
                              {...register("city", { required: true })}
                              style={{
                                padding: "14px 16px",
                                background: "rgba(8, 0, 15, 0.6)",
                                border: `1px solid ${errors.city ? "#EF4444" : "rgba(192, 132, 252, 0.2)"}`,
                                borderRadius: 2,
                                color: "#fff",
                                fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                                fontSize: 13,
                                outline: "none",
                                transition: "border-color 0.2s ease",
                              }}
                              onFocus={(e) => { if (!errors.city) e.target.style.borderColor = "#C084FC"; }}
                              onBlur={(e) => { if (!errors.city) e.target.style.borderColor = "rgba(192, 132, 252, 0.2)"; }}
                            />
                            {errors.city && <span style={{ color: "#EF4444", fontSize: 10 }}>{t("requiredField")}</span>}
                          </div>

                          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                            <label style={{ fontSize: 11, fontFamily: "var(--font-jetbrains)", color: "#9E9EBE", textTransform: "uppercase", letterSpacing: "0.15em" }}>
                              {t("zip")} *
                            </label>
                            <input
                              type="text"
                              placeholder={t("zipPlaceholder")}
                              {...register("zip", {
                                required: true,
                                pattern: /^[a-zA-Z0-9\s-]{3,10}$/,
                              })}
                              style={{
                                padding: "14px 16px",
                                background: "rgba(8, 0, 15, 0.6)",
                                border: `1px solid ${errors.zip ? "#EF4444" : "rgba(192, 132, 252, 0.2)"}`,
                                borderRadius: 2,
                                color: "#fff",
                                fontFamily: "var(--font-jetbrains)",
                                fontSize: 13,
                                outline: "none",
                                transition: "border-color 0.2s ease",
                              }}
                              onFocus={(e) => { if (!errors.zip) e.target.style.borderColor = "#C084FC"; }}
                              onBlur={(e) => { if (!errors.zip) e.target.style.borderColor = "rgba(192, 132, 252, 0.2)"; }}
                            />
                            {errors.zip && (
                              <span style={{ color: "#EF4444", fontSize: 10 }}>
                                {errors.zip.type === "required" ? t("requiredField") : t("invalidZip")}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Phone Number */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                          <label style={{ fontSize: 11, fontFamily: "var(--font-jetbrains)", color: "#9E9EBE", textTransform: "uppercase", letterSpacing: "0.15em" }}>
                            {t("phone")} *
                          </label>
                          <input
                            type="text"
                            placeholder={t("phonePlaceholder")}
                            {...register("phone", {
                              required: true,
                              pattern: /^[+]?[0-9\s-()]{6,20}$/,
                            })}
                            style={{
                              padding: "14px 16px",
                              background: "rgba(8, 0, 15, 0.6)",
                              border: `1px solid ${errors.phone ? "#EF4444" : "rgba(192, 132, 252, 0.2)"}`,
                              borderRadius: 2,
                              color: "#fff",
                              fontFamily: "var(--font-jetbrains)",
                              fontSize: 13,
                              outline: "none",
                              transition: "border-color 0.2s ease",
                            }}
                            onFocus={(e) => { if (!errors.phone) e.target.style.borderColor = "#C084FC"; }}
                            onBlur={(e) => { if (!errors.phone) e.target.style.borderColor = "rgba(192, 132, 252, 0.2)"; }}
                          />
                          {errors.phone && (
                            <span style={{ color: "#EF4444", fontSize: 10 }}>
                              {errors.phone.type === "required" ? t("requiredField") : t("invalidPhone")}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Payment Details */}
                    <div
                      style={{
                        background: "rgba(19, 0, 32, 0.4)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(192, 132, 252, 0.1)",
                        borderRadius: 4,
                        padding: 32,
                        textAlign: "start",
                      }}
                    >
                      <h2
                        style={{
                          fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                          fontSize: 18,
                          fontWeight: 600,
                          color: "#C084FC",
                          marginBottom: 24,
                        }}
                      >
                        {t("paymentHeading")}
                      </h2>
                      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                        {/* Card Number */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                          <label style={{ fontSize: 11, fontFamily: "var(--font-jetbrains)", color: "#9E9EBE", textTransform: "uppercase", letterSpacing: "0.15em" }}>
                            {t("cardNumber")} *
                          </label>
                          <input
                            type="text"
                            placeholder={t("cardNumberPlaceholder")}
                            {...register("cardNumber", {
                              required: true,
                              pattern: /^[0-9\s-]{13,19}$/,
                            })}
                            style={{
                              padding: "14px 16px",
                              background: "rgba(8, 0, 15, 0.6)",
                              border: `1px solid ${errors.cardNumber ? "#EF4444" : "rgba(192, 132, 252, 0.2)"}`,
                              borderRadius: 2,
                              color: "#fff",
                              fontFamily: "var(--font-jetbrains)",
                              fontSize: 13,
                              outline: "none",
                              transition: "border-color 0.2s ease",
                            }}
                            onFocus={(e) => { if (!errors.cardNumber) e.target.style.borderColor = "#C084FC"; }}
                            onBlur={(e) => { if (!errors.cardNumber) e.target.style.borderColor = "rgba(192, 132, 252, 0.2)"; }}
                          />
                          {errors.cardNumber && (
                            <span style={{ color: "#EF4444", fontSize: 10 }}>
                              {errors.cardNumber.type === "required" ? t("requiredField") : t("invalidCard")}
                            </span>
                          )}
                        </div>

                        {/* Expiry & CVV */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                            <label style={{ fontSize: 11, fontFamily: "var(--font-jetbrains)", color: "#9E9EBE", textTransform: "uppercase", letterSpacing: "0.15em" }}>
                              {t("expiry")} *
                            </label>
                            <input
                              type="text"
                              placeholder={t("expiryPlaceholder")}
                              {...register("expiry", {
                                required: true,
                                pattern: /^(0[1-9]|1[0-2])\/?([0-9]{2})$/,
                              })}
                              style={{
                                padding: "14px 16px",
                                background: "rgba(8, 0, 15, 0.6)",
                                border: `1px solid ${errors.expiry ? "#EF4444" : "rgba(192, 132, 252, 0.2)"}`,
                                borderRadius: 2,
                                color: "#fff",
                                fontFamily: "var(--font-jetbrains)",
                                fontSize: 13,
                                outline: "none",
                                transition: "border-color 0.2s ease",
                              }}
                              onFocus={(e) => { if (!errors.expiry) e.target.style.borderColor = "#C084FC"; }}
                              onBlur={(e) => { if (!errors.expiry) e.target.style.borderColor = "rgba(192, 132, 252, 0.2)"; }}
                            />
                            {errors.expiry && (
                              <span style={{ color: "#EF4444", fontSize: 10 }}>
                                {errors.expiry.type === "required" ? t("requiredField") : t("invalidExpiry")}
                              </span>
                            )}
                          </div>

                          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                            <label style={{ fontSize: 11, fontFamily: "var(--font-jetbrains)", color: "#9E9EBE", textTransform: "uppercase", letterSpacing: "0.15em" }}>
                              {t("cvv")} *
                            </label>
                            <input
                              type="text"
                              placeholder={t("cvvPlaceholder")}
                              {...register("cvv", {
                                required: true,
                                pattern: /^[0-9]{3,4}$/,
                              })}
                              style={{
                                padding: "14px 16px",
                                background: "rgba(8, 0, 15, 0.6)",
                                border: `1px solid ${errors.cvv ? "#EF4444" : "rgba(192, 132, 252, 0.2)"}`,
                                borderRadius: 2,
                                color: "#fff",
                                fontFamily: "var(--font-jetbrains)",
                                fontSize: 13,
                                outline: "none",
                                transition: "border-color 0.2s ease",
                              }}
                              onFocus={(e) => { if (!errors.cvv) e.target.style.borderColor = "#C084FC"; }}
                              onBlur={(e) => { if (!errors.cvv) e.target.style.borderColor = "rgba(192, 132, 252, 0.2)"; }}
                            />
                            {errors.cvv && (
                              <span style={{ color: "#EF4444", fontSize: 10 }}>
                                {errors.cvv.type === "required" ? t("requiredField") : t("invalidCvv")}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column - Order Summary */}
                  <div>
                    <div
                      style={{
                        background: "rgba(19, 0, 32, 0.4)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(192, 132, 252, 0.15)",
                        borderRadius: 4,
                        padding: 32,
                        position: "sticky",
                        top: 100,
                        textAlign: "start",
                      }}
                    >
                      <h2
                        style={{
                          fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                          fontSize: 18,
                          fontWeight: 600,
                          color: "#C084FC",
                          marginBottom: 24,
                          borderBottom: "1px solid rgba(192,132,252,0.1)",
                          paddingBottom: 12,
                        }}
                      >
                        {t("orderSummary")}
                      </h2>

                      {/* Items list */}
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 16,
                          maxHeight: 280,
                          overflowY: "auto",
                          marginBottom: 24,
                          paddingInlineEnd: 8,
                        }}
                      >
                        {items.map((item) => (
                          <div
                            key={item.id}
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: 16,
                            }}
                          >
                            <div style={{ display: "flex", gap: 12, alignItems: "center", minWidth: 0 }}>
                              <div
                                style={{
                                  width: 48,
                                  height: 48,
                                  borderRadius: 2,
                                  overflow: "hidden",
                                  position: "relative",
                                  flexShrink: 0,
                                }}
                              >
                                <Image src={item.image} alt={getTranslatedProductName(item)} fill sizes="48px" style={{ objectFit: "cover" }} />
                              </div>
                              <div style={{ minWidth: 0 }}>
                                <p
                                  style={{
                                    fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                                    fontSize: 13,
                                    fontWeight: 500,
                                    color: "#fff",
                                    margin: 0,
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                  }}
                                >
                                  {getTranslatedProductName(item)}
                                </p>
                                <p style={{ fontFamily: "var(--font-jetbrains)", fontSize: 10, color: "#9E9EBE", margin: "2px 0 0 0" }}>
                                  Qty: {item.quantity.toLocaleString(locale)}
                                </p>
                              </div>
                            </div>
                            <span style={{ fontFamily: "var(--font-jetbrains)", fontSize: 13, color: "#fff", fontWeight: 600 }}>
                              ${(item.price * item.quantity).toLocaleString(locale, { useGrouping: false })}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Price breakup */}
                      <div
                        style={{
                          borderTop: "1px solid rgba(192,132,252,0.1)",
                          paddingTop: 16,
                          display: "flex",
                          flexDirection: "column",
                          gap: 12,
                          marginBottom: 24,
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#9E9EBE" }}>
                          <span>{t("subtotal")}</span>
                          <span style={{ fontFamily: "var(--font-jetbrains)", color: "#fff" }}>
                            ${subtotal.toLocaleString(locale, { useGrouping: false })}
                          </span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#9E9EBE" }}>
                          <span>{t("shipping")}</span>
                          <span style={{ fontFamily: "var(--font-jetbrains)", color: shippingCost === 0 ? "#C084FC" : "#fff" }}>
                            {shippingCost === 0 ? t("free") : `$${shippingCost.toLocaleString(locale)}`}
                          </span>
                        </div>
                        <div
                          style={{
                            borderTop: "1px solid rgba(192,132,252,0.15)",
                            paddingTop: 16,
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: 16,
                            fontWeight: 700,
                          }}
                        >
                          <span style={{ color: "#fff" }}>{t("total")}</span>
                          <span style={{ fontFamily: "var(--font-jetbrains)", color: "#C084FC" }}>
                            ${total.toLocaleString(locale, { useGrouping: false })}
                          </span>
                        </div>
                      </div>

                      {/* Checkout Submit Button */}
                      <button
                        id="submit-order-btn"
                        type="submit"
                        disabled={isSubmitting}
                        style={{
                          width: "100%",
                          padding: "18px",
                          background: isSubmitting ? "rgba(192,132,252,0.2)" : "#C084FC",
                          border: "none",
                          borderRadius: 2,
                          color: isSubmitting ? "#9E9EBE" : "#08000F",
                          fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                          fontSize: 14,
                          fontWeight: 700,
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          cursor: isSubmitting ? "not-allowed" : "pointer",
                          transition: "all 0.3s ease",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 12,
                        }}
                        onMouseEnter={(e) => {
                          if (!isSubmitting) {
                            e.currentTarget.style.background = "#F0ABFC";
                            e.currentTarget.style.boxShadow = "0 0 32px rgba(192,132,252,0.4)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isSubmitting) {
                            e.currentTarget.style.background = "#C084FC";
                            e.currentTarget.style.boxShadow = "none";
                          }
                        }}
                      >
                        {isSubmitting && (
                          <div
                            style={{
                              width: 16,
                              height: 16,
                              borderRadius: "50%",
                              border: "2px solid rgba(158,158,190,0.5)",
                              borderTopColor: "#C084FC",
                              animation: "spin 1s linear infinite",
                            }}
                          />
                        )}
                        {isSubmitting ? t("placingOrder") : t("placeOrder")}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </motion.div>
          ) : (
            /* Success confirmation screen */
            <motion.div
              key="checkout-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              style={{
                maxWidth: 600,
                margin: "80px auto 0",
                background: "rgba(19, 0, 32, 0.6)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(192, 132, 252, 0.25)",
                borderRadius: 8,
                padding: "60px 40px",
                textAlign: "center",
                boxShadow: "0 24px 64px rgba(0,0,0,0.7), 0 0 40px rgba(192,132,252,0.08)",
              }}
            >
              {/* Checkmark animation */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2, damping: 15 }}
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: "rgba(192, 132, 252, 0.15)",
                  border: "2px solid #C084FC",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 32px",
                  boxShadow: "0 0 30px rgba(192,132,252,0.3)",
                }}
              >
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C084FC"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </motion.div>

              <h1
                style={{
                  fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-bebas)",
                  fontSize: isRtl ? 32 : 44,
                  letterSpacing: isRtl ? "0" : "0.04em",
                  marginBottom: 16,
                  color: "#fff",
                }}
              >
                {t("successTitle")}
              </h1>

              <p
                style={{
                  fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                  fontSize: 15,
                  color: "#9E9EBE",
                  lineHeight: 1.8,
                  marginBottom: 40,
                }}
              >
                {t("successMessage", { orderId })}
              </p>

              <button
                onClick={() => router.push("/")}
                style={{
                  width: "100%",
                  padding: "18px",
                  background: "linear-gradient(135deg, #C084FC 0%, #7C3AED 100%)",
                  border: "none",
                  borderRadius: 2,
                  color: "#fff",
                  fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  boxShadow: "0 0 24px rgba(192,132,252,0.35)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 0 36px rgba(192,132,252,0.55)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 0 24px rgba(192,132,252,0.35)";
                }}
              >
                {t("continueShopping")}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
