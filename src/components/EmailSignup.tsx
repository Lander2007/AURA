"use client";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLocale, useTranslations } from "next-intl";

type FormData = {
  email: string;
};

function SignupParticlesBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: { x: number; y: number; size: number; speed: number; opacity: number }[] = [];
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.4 + 0.1,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }

    let id: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.y -= p.speed;
        if (p.y < -5) { p.y = canvas.height + 5; p.x = Math.random() * canvas.width; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(192,132,252,${p.opacity})`;
        ctx.fill();
      });
      id = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}

export default function EmailSignup() {
  const t = useTranslations("EmailSignup");
  const locale = useLocale();
  const isRtl = locale === "ar";

  const schema = z.object({
    email: z.string().email(t("errorInvalidEmail")),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (_data: FormData) => {
    // Simulate submission
    setTimeout(() => reset(), 5000);
  };

  return (
    <section
      id="newsletter"
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "140px 32px",
        textAlign: "center",
        background: "#08000F",
      }}
    >
      {/* Radial violet glow behind headline */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 400,
          background: "radial-gradient(ellipse at center, rgba(192,132,252,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <SignupParticlesBg />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 680, margin: "0 auto" }}>
        <div className="reveal">
          <span
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
              fontSize: 11,
              color: "#C084FC",
              letterSpacing: isRtl ? "0" : "0.2em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 16,
            }}
          >
            {t("tag")}
          </span>

          <h2
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-bebas)",
              fontSize: isRtl ? "clamp(48px, 8vw, 76px)" : "clamp(60px, 10vw, 100px)",
              letterSpacing: isRtl ? "0" : "-0.03em",
              color: "#fff",
              lineHeight: isRtl ? 1.15 : 0.92,
              marginBottom: 20,
            }}
          >
            {t("headline")}
          </h2>

          <p
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
              fontSize: isRtl ? 14 : 16,
              color: "#9E9EBE",
              lineHeight: 1.7,
              marginBottom: 48,
            }}
          >
            {t("subtext")}
          </p>

          {isSubmitSuccessful ? (
            <div
              style={{
                padding: "24px 40px",
                border: "1px solid rgba(192,132,252,0.4)",
                borderRadius: 2,
                background: "rgba(192,132,252,0.08)",
                display: "inline-block",
                textAlign: "start",
              }}
            >
              <div
                style={{
                  fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-bebas)",
                  fontSize: isRtl ? 20 : 28,
                  color: "#C084FC",
                  letterSpacing: "0.05em",
                  marginBottom: 8,
                }}
              >
                {t("successHeader")}
              </div>
              <div
                style={{
                  fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                  fontSize: 14,
                  color: "#9E9EBE",
                }}
              >
                {t("successSubtext")}
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              style={{
                display: "flex",
                gap: 12,
                maxWidth: 520,
                margin: "0 auto",
                flexWrap: "wrap",
              }}
            >
              <div style={{ flex: 1, minWidth: 240, position: "relative" }}>
                <input
                  id="email-input"
                  type="email"
                  placeholder={t("placeholder")}
                  {...register("email")}
                  style={{
                    width: "100%",
                    padding: "16px 20px",
                    background: "rgba(19,0,32,0.8)",
                    border: "1px solid rgba(192,132,252,0.2)",
                    borderRadius: 2,
                    color: "#fff",
                    fontFamily: "var(--font-outfit)",
                    fontSize: 14,
                    outline: "none",
                    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                    textAlign: "start",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#C084FC";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(192,132,252,0.12)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "rgba(192,132,252,0.2)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
                {errors.email && (
                  <p
                    style={{
                      fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
                      fontSize: 10,
                      color: "#FBB024",
                      letterSpacing: "0.06em",
                      position: "absolute",
                      bottom: -20,
                      insetInlineStart: 0,
                    }}
                  >
                    {errors.email.message}
                  </p>
                )}
              </div>

              <button
                id="newsletter-submit"
                type="submit"
                className="btn-glow"
                style={{
                  padding: "16px 28px",
                  background: "#C084FC",
                  border: "none",
                  borderRadius: 2,
                  color: "#08000F",
                  fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#F0ABFC";
                  e.currentTarget.style.boxShadow = "0 0 32px rgba(192,132,252,0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#C084FC";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {t("submit")}
              </button>
            </form>
          )}

          <p
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
              fontSize: 10,
              color: "rgba(158,158,190,0.5)",
              letterSpacing: "0.08em",
              marginTop: 24,
              textTransform: "uppercase",
            }}
          >
            {t("disclaimer")}
          </p>
        </div>
      </div>
    </section>
  );
}
