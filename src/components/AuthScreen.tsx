"use client";
import { useState, useEffect, useRef } from "react";
import { useAuthStore } from "@/store/authStore";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

function AuthParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    interface Particle {
      x: number;
      y: number;
      size: number;
      speedY: number;
      drift: number;
      opacity: number;
      opacitySpeed: number;
    }

    const particles: Particle[] = [];
    const COUNT = 40;

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 1.5 + 0.5,
        speedY: -(Math.random() * 0.3 + 0.1),
        drift: (Math.random() - 0.5) * 0.1,
        opacity: Math.random() * 0.5 + 0.1,
        opacitySpeed: (Math.random() - 0.5) * 0.003,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.drift;
        p.opacity += p.opacitySpeed;

        if (p.opacity <= 0.05 || p.opacity >= 0.7) p.opacitySpeed *= -1;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(192, 132, 252, ${p.opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
}

export default function AuthScreen() {
  const t = useTranslations("Auth");
  const locale = useLocale();
  const isRtl = locale === "ar";

  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showMockGoogle, setShowMockGoogle] = useState(false);
  const [showGoogleSetup, setShowGoogleSetup] = useState(false);
  const [googleClientId, setGoogleClientId] = useState("");
  const [setupClientId, setSetupClientId] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  const { login, register, loginWithGoogle, isLoading, error, clearError } = useAuthStore();

  // Load client ID from environment or sessionStorage on mount
  useEffect(() => {
    const envId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
    const sessionStoreId = typeof window !== "undefined" ? sessionStorage.getItem("aura_google_client_id") || "" : "";
    const activeId = envId || sessionStoreId;
    if (activeId) {
      setGoogleClientId(activeId);
      setSetupClientId(activeId);
    }
  }, []);

  // Dynamically load Google Identity Services script
  useEffect(() => {
    let script = document.querySelector('script[src="https://accounts.google.com/gsi/client"]') as HTMLScriptElement;

    const initializeGoogle = () => {
      if (googleClientId && (window as any).google) {
        try {
          (window as any).google.accounts.id.initialize({
            client_id: googleClientId,
            callback: (response: any) => {
              loginWithGoogle(response.credential);
            },
          });

          const btnEl = document.getElementById("real-google-btn");
          if (btnEl) {
            (window as any).google.accounts.id.renderButton(btnEl, {
              theme: "filled_blue",
              size: "large",
              width: 356,
              shape: "rectangular",
              locale: locale === "ar" ? "ar" : "en",
            });
          }
        } catch (err) {
          console.error("Google Identity Services initialization failed:", err);
        }
      }
    };

    if (script) {
      if ((window as any).google) {
        initializeGoogle();
      } else {
        script.addEventListener("load", initializeGoogle);
      }
    } else {
      script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      script.onload = initializeGoogle;
      document.body.appendChild(script);
    }

    return () => {
      // Keep script in body to allow reuse on subsequent mounts
    };
  }, [googleClientId, locale]);

  const handleToggleMode = () => {
    setIsLogin(!isLogin);
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setValidationError(null);
    clearError();
  };

  const validateForm = () => {
    if (!email || !password) {
      setValidationError(t("errorRequired"));
      return false;
    }
    if (!isLogin) {
      if (!name) {
        setValidationError(t("errorName"));
        return false;
      }
      if (password !== confirmPassword) {
        setValidationError(t("errorMismatched"));
        return false;
      }
      if (password.length < 6) {
        setValidationError(t("errorLength"));
        return false;
      }
    }
    setValidationError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (isLogin) {
      await login(email, password);
    } else {
      await register(name, email, password);
    }
  };

  const handleMockGoogleSelect = async (gName: string, gEmail: string, gId: string, gPicture: string) => {
    setShowMockGoogle(false);
    const mockIdToken = `mock-${encodeURIComponent(gName)}-${encodeURIComponent(gEmail)}-${gId}-${encodeURIComponent(gPicture)}`;
    await loginWithGoogle(mockIdToken);
  };

  const handleSaveConfig = async () => {
    if (!setupClientId) return;
    try {
      const res = await fetch("/api/auth/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientId: setupClientId }),
      });
      if (res.ok) {
        setGoogleClientId(setupClientId);
        sessionStorage.setItem("aura_google_client_id", setupClientId);
        setShowGoogleSetup(false);
      } else {
        alert("Failed to save credentials to local configuration.");
      }
    } catch (err) {
      console.error("Save config error:", err);
    }
  };

  const mockGoogleAccounts = [
    { name: "Jordan Reeves", email: "jordan@aura.fit", id: "google-mock-jordan", picture: "/athlete-2.png" },
    { name: "Maya Chen", email: "maya@aura.fit", id: "google-mock-maya", picture: "/athlete-1.png" },
    { name: "Sage Nakamura", email: "sage@aura.fit", id: "google-mock-sage", picture: "/athlete-3.png" },
  ];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 500,
        background: "#08000F",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Space particle field background */}
      <AuthParticleCanvas />

      {/* Decorative ambient glowing grids */}
      <div style={{
        position: "absolute",
        width: 600,
        height: 600,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(192, 132, 252, 0.08) 0%, transparent 70%)",
        pointerEvents: "none",
        zIndex: 1,
      }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, type: "spring", damping: 25 }}
        style={{
          width: "100%",
          maxWidth: 420,
          background: "rgba(19, 0, 32, 0.85)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(192, 132, 252, 0.18)",
          borderRadius: 8,
          padding: "40px 32px",
          boxShadow: "0 24px 48px rgba(0,0,0,0.65), 0 0 32px rgba(192, 132, 252, 0.12)",
          zIndex: 5,
          position: "relative",
          margin: "0 20px",
        }}
      >
        {/* Top brand header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h2
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: 48,
              letterSpacing: "0.08em",
              color: "#fff",
              textShadow: "0 0 20px rgba(192,132,252,0.8)",
              lineHeight: 1,
              margin: "0 0 8px 0",
            }}
          >
            AURA
          </h2>
          <p
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
              fontSize: 10,
              color: "#9E9EBE",
              letterSpacing: isRtl ? "0" : "0.15em",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            {isLogin ? t("titleLogin") : t("titleRegister")}
          </p>
        </div>

        {/* Error panel */}
        {(validationError || error) && (
          <div
            style={{
              padding: "12px 16px",
              background: "rgba(239, 68, 68, 0.1)",
              border: "1px solid rgba(239, 68, 68, 0.3)",
              borderRadius: 4,
              marginBottom: 20,
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
              fontSize: 13,
              color: "#F87171",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ textAlign: "start" }}>{validationError || error}</span>
            <button
              onClick={() => {
                setValidationError(null);
                clearError();
              }}
              style={{
                background: "none",
                border: "none",
                color: "#F87171",
                cursor: "pointer",
                fontWeight: 700,
                padding: "0 4px",
              }}
            >
              ✕
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {!isLogin && (
            <div style={{ display: "flex", flexDirection: "column", gap: 6, textAlign: "start" }}>
              <label style={{ fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)", fontSize: 10, color: "#9E9EBE", letterSpacing: "0.1em", textTransform: "uppercase" }}>{t("name")}</label>
              <input
                type="text"
                placeholder={t("namePlaceholder")}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setValidationError(null);
                }}
                disabled={isLoading}
                style={{
                  background: "rgba(8,0,15,0.4)",
                  border: "1px solid rgba(192, 132, 252, 0.2)",
                  borderRadius: 4,
                  padding: "12px 16px",
                  color: "#fff",
                  fontFamily: "var(--font-outfit)",
                  fontSize: 14,
                  outline: "none",
                  transition: "all 0.3s ease",
                  textAlign: "start",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#C084FC";
                  e.currentTarget.style.boxShadow = "0 0 10px rgba(192, 132, 252, 0.25)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "rgba(192, 132, 252, 0.2)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 6, textAlign: "start" }}>
            <label style={{ fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)", fontSize: 10, color: "#9E9EBE", letterSpacing: "0.1em", textTransform: "uppercase" }}>{t("email")}</label>
            <input
              type="email"
              placeholder={t("emailPlaceholder")}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setValidationError(null);
              }}
              disabled={isLoading}
              style={{
                background: "rgba(8,0,15,0.4)",
                border: "1px solid rgba(192, 132, 252, 0.2)",
                borderRadius: 4,
                padding: "12px 16px",
                color: "#fff",
                fontFamily: "var(--font-outfit)",
                fontSize: 14,
                outline: "none",
                transition: "all 0.3s ease",
                textAlign: "start",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#C084FC";
                e.currentTarget.style.boxShadow = "0 0 10px rgba(192, 132, 252, 0.25)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "rgba(192, 132, 252, 0.2)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6, textAlign: "start" }}>
            <label style={{ fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)", fontSize: 10, color: "#9E9EBE", letterSpacing: "0.1em", textTransform: "uppercase" }}>{t("password")}</label>
            <input
              type="password"
              placeholder={t("passwordPlaceholder")}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setValidationError(null);
              }}
              disabled={isLoading}
              style={{
                background: "rgba(8,0,15,0.4)",
                border: "1px solid rgba(192, 132, 252, 0.2)",
                borderRadius: 4,
                padding: "12px 16px",
                color: "#fff",
                fontFamily: "var(--font-outfit)",
                fontSize: 14,
                outline: "none",
                transition: "all 0.3s ease",
                textAlign: "start",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#C084FC";
                e.currentTarget.style.boxShadow = "0 0 10px rgba(192, 132, 252, 0.25)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "rgba(192, 132, 252, 0.2)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>

          {!isLogin && (
            <div style={{ display: "flex", flexDirection: "column", gap: 6, textAlign: "start" }}>
              <label style={{ fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)", fontSize: 10, color: "#9E9EBE", letterSpacing: "0.1em", textTransform: "uppercase" }}>{t("confirmPassword")}</label>
              <input
                type="password"
                placeholder={t("confirmPasswordPlaceholder")}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setValidationError(null);
                }}
                disabled={isLoading}
                style={{
                  background: "rgba(8,0,15,0.4)",
                  border: "1px solid rgba(192, 132, 252, 0.2)",
                  borderRadius: 4,
                  padding: "12px 16px",
                  color: "#fff",
                  fontFamily: "var(--font-outfit)",
                  fontSize: 14,
                  outline: "none",
                  transition: "all 0.3s ease",
                  textAlign: "start",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#C084FC";
                  e.currentTarget.style.boxShadow = "0 0 10px rgba(192, 132, 252, 0.25)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "rgba(192, 132, 252, 0.2)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              padding: "14px",
              background: "#C084FC",
              color: "#08000F",
              border: "none",
              borderRadius: 2,
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: isLoading ? "not-allowed" : "pointer",
              transition: "all 0.3s ease",
              marginTop: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              boxShadow: "0 0 0 rgba(192,132,252,0)",
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.currentTarget.style.background = "#F0ABFC";
                e.currentTarget.style.boxShadow = "0 0 20px rgba(192, 132, 252, 0.4)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isLoading) {
                e.currentTarget.style.background = "#C084FC";
                e.currentTarget.style.boxShadow = "none";
              }
            }}
          >
            {isLoading ? (
              <span className="spinner" style={{ display: "inline-block", width: 16, height: 16, border: "2px solid #08000F", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
            ) : isLogin ? (
              t("submitLogin")
            ) : (
              t("submitRegister")
            )}
          </button>
        </form>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", margin: "24px 0", gap: 16 }}>
          <div style={{ flex: 1, height: 1, background: "rgba(192, 132, 252, 0.15)" }} />
          <span style={{ fontFamily: "var(--font-jetbrains)", fontSize: 9, color: "#9E9EBE", letterSpacing: "0.1em" }}>{t("or")}</span>
          <div style={{ flex: 1, height: 1, background: "rgba(192, 132, 252, 0.15)" }} />
        </div>

        {/* Google OAuth Layout Area */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, width: "100%" }}>
          {googleClientId ? (
            /* Real Google Sign-in iframe container */
            <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div id="real-google-btn" style={{ width: "100%", display: "flex", justifyContent: "center" }} />
              <button
                onClick={() => setShowGoogleSetup(true)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#9E9EBE",
                  fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                  fontSize: 11,
                  cursor: "pointer",
                  letterSpacing: "0.05em",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C084FC")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#9E9EBE")}
              >
                {t("changeGoogle")}
              </button>
            </div>
          ) : (
            /* Custom button that guides configuration */
            <button
              onClick={() => setShowGoogleSetup(true)}
              disabled={isLoading}
              style={{
                width: "100%",
                padding: "12px",
                background: "rgba(192, 132, 252, 0.05)",
                border: "1px solid rgba(192, 132, 252, 0.3)",
                borderRadius: 2,
                color: "#fff",
                fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.05em",
                cursor: isLoading ? "not-allowed" : "pointer",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
              }}
              onMouseEnter={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.background = "rgba(192, 132, 252, 0.15)";
                  e.currentTarget.style.borderColor = "#C084FC";
                  e.currentTarget.style.boxShadow = "0 0 15px rgba(192, 132, 252, 0.2)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.background = "rgba(192, 132, 252, 0.05)";
                  e.currentTarget.style.borderColor = "rgba(192, 132, 252, 0.3)";
                  e.currentTarget.style.boxShadow = "none";
                }
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.43 0-6.223-2.793-6.223-6.223s2.793-6.222 6.223-6.222c1.5 0 2.85.536 3.89 1.452l3.054-3.053C18.995 2.502 15.827 1.5 12.24 1.5 6.42 1.5 1.714 6.205 1.714 12s4.706 10.5 10.526 10.5c5.8 0 9.873-4.072 9.873-10.029 0-.678-.06-1.33-.173-1.957H12.24z"
                />
              </svg>
              {t("googleBtn")}
            </button>
          )}
        </div>

        {/* Toggle Mode Link */}
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <button
            onClick={handleToggleMode}
            disabled={isLoading}
            style={{
              background: "none",
              border: "none",
              color: "#9E9EBE",
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
              fontSize: 13,
              cursor: "pointer",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#C084FC")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#9E9EBE")}
          >
            {isLogin ? (
              <>
                {t("toggleNew").split("?")[0]}? <span style={{ color: "#C084FC", fontWeight: 600 }}>{t("toggleNew").split("?")[1]}</span>
              </>
            ) : (
              <>
                {t("toggleExists").split("?")[0]}? <span style={{ color: "#C084FC", fontWeight: 600 }}>{t("toggleExists").split("?")[1] || t("toggleExists")}</span>
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Mock Google Consent Screen Drawer / Overlay */}
      <AnimatePresence>
        {showMockGoogle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.85)",
              backdropFilter: "blur(8px)",
              zIndex: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              style={{
                width: "min(380px, 90vw)",
                background: "#0D0018",
                border: "1px solid rgba(192, 132, 252, 0.3)",
                borderRadius: 8,
                padding: "28px 24px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.7), 0 0 30px rgba(192,132,252,0.15)",
                position: "relative",
              }}
            >
              <button
                onClick={() => setShowMockGoogle(false)}
                style={{
                  position: "absolute",
                  top: 16,
                  insetInlineEnd: 16,
                  background: "none",
                  border: "none",
                  color: "#9E9EBE",
                  fontSize: 18,
                  cursor: "pointer",
                }}
              >
                ✕
              </button>

              <div style={{ textAlign: "center", marginBottom: 24 }}>
                <svg width="24" height="24" viewBox="0 0 24 24" style={{ margin: "0 auto 12px" }}>
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <h3 style={{ fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)", fontSize: 16, fontWeight: 600, color: "#fff", margin: "0 0 6px 0" }}>{t("chooseAccount")}</h3>
                <p style={{ fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)", fontSize: 12, color: "#9E9EBE", margin: 0 }}>{t("toContinue")}</p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {mockGoogleAccounts.map((account) => (
                  <button
                    key={account.id}
                    onClick={() => handleMockGoogleSelect(account.name, account.email, account.id, account.picture)}
                    style={{
                      width: "100%",
                      padding: "12px",
                      background: "rgba(192, 132, 252, 0.04)",
                      border: "1px solid rgba(192, 132, 252, 0.12)",
                      borderRadius: 6,
                      color: "#fff",
                      cursor: "pointer",
                      textAlign: "start",
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(192, 132, 252, 0.08)";
                      e.currentTarget.style.borderColor = "rgba(192, 132, 252, 0.3)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "rgba(192, 132, 252, 0.04)";
                      e.currentTarget.style.borderColor = "rgba(192, 132, 252, 0.12)";
                    }}
                  >
                    <div style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #7C3AED, #C084FC)",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 14,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-outfit)",
                      overflow: "hidden",
                    }}>
                      <img
                        src={account.picture}
                        alt={account.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                    <div style={{ textAlign: "start" }}>
                      <p style={{ fontFamily: "var(--font-outfit)", fontSize: 13, fontWeight: 600, color: "#fff", margin: 0 }}>{account.name}</p>
                      <p style={{ fontFamily: "var(--font-jetbrains)", fontSize: 10, color: "#9E9EBE", margin: "2px 0 0 0" }}>{account.email}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Google OAuth Real Credentials Configuration Modal */}
      <AnimatePresence>
        {showGoogleSetup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.85)",
              backdropFilter: "blur(8px)",
              zIndex: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              style={{
                width: "min(440px, 90vw)",
                background: "#0D0018",
                border: "1px solid rgba(192, 132, 252, 0.3)",
                borderRadius: 8,
                padding: "28px 24px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.7), 0 0 30px rgba(192, 132, 252, 0.15)",
                position: "relative",
              }}
            >
              <button
                onClick={() => setShowGoogleSetup(false)}
                style={{
                  position: "absolute",
                  top: 16,
                  insetInlineEnd: 16,
                  background: "none",
                  border: "none",
                  color: "#9E9EBE",
                  fontSize: 18,
                  cursor: "pointer",
                }}
              >
                ✕
              </button>

              <div style={{ textAlign: "center", marginBottom: 20 }}>
                <h3 style={{ fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)", fontSize: 18, fontWeight: 600, color: "#fff", margin: "0 0 6px 0" }}>{t("googleSetup")}</h3>
                <p style={{ fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)", fontSize: 12, color: "#9E9EBE", margin: 0 }}>{t("googleSetupDesc")}</p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 14, fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)", fontSize: 12, color: "#9E9EBE", lineHeight: 1.5, textAlign: "start" }}>
                <p>{t("googleSetupInstructions")}</p>
                <ol style={{ paddingInlineStart: 18, display: "flex", flexDirection: "column", gap: 6 }}>
                  <li>{t("googleSetupStep1")}</li>
                  <li>{t("googleSetupStep2")}</li>
                  <li>{t("googleSetupStep3")}</li>
                  <li>{t("googleSetupStep4")}</li>
                </ol>

                <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
                  <label style={{ fontFamily: "var(--font-jetbrains)", fontSize: 10, color: "#9E9EBE", letterSpacing: "0.15em", textTransform: "uppercase" }}>Google Client ID</label>
                  <input
                    type="text"
                    placeholder="your-client-id.apps.googleusercontent.com"
                    value={setupClientId}
                    onChange={(e) => setSetupClientId(e.target.value)}
                    style={{
                      width: "100%",
                      background: "rgba(8,0,15,0.4)",
                      border: "1px solid rgba(192, 132, 252, 0.2)",
                      borderRadius: 4,
                      padding: "10px 12px",
                      color: "#fff",
                      fontSize: 12,
                      outline: "none",
                      textAlign: "start",
                    }}
                  />
                </div>

                <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                  <button
                    onClick={handleSaveConfig}
                    style={{
                      flex: 1,
                      padding: "12px",
                      background: "#C084FC",
                      color: "#08000F",
                      border: "none",
                      borderRadius: 2,
                      fontWeight: 700,
                      cursor: "pointer",
                      textTransform: "uppercase",
                      fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                    }}
                  >
                    {t("saveConfig")}
                  </button>
                  <button
                    onClick={() => {
                      setShowGoogleSetup(false);
                      setShowMockGoogle(true);
                    }}
                    style={{
                      padding: "12px 16px",
                      background: "transparent",
                      border: "1px solid rgba(192, 132, 252, 0.3)",
                      color: "#C084FC",
                      borderRadius: 2,
                      fontWeight: 600,
                      cursor: "pointer",
                      textTransform: "uppercase",
                      fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                    }}
                  >
                    {t("useMock")}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
