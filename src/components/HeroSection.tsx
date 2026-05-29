"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

function ParticleCanvas() {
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
    const COUNT = 60;

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 2 + 0.5,
        speedY: -(Math.random() * 0.6 + 0.2),
        drift: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.6 + 0.1,
        opacitySpeed: (Math.random() - 0.5) * 0.005,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.drift;
        p.opacity += p.opacitySpeed;

        if (p.opacity <= 0.05 || p.opacity >= 0.8) p.opacitySpeed *= -1;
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

export default function HeroSection() {
  const t = useTranslations("Hero");
  const locale = useLocale();
  const isRtl = locale === "ar";

  return (
    <section
      id="hero"
      className="hero-gradient"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Concentric rings */}
      <div
        style={{
          position: "absolute",
          insetInlineEnd: "28%",
          top: "50%",
          transform: isRtl ? "translate(-50%, -50%)" : "translate(50%, -50%)",
          width: 600,
          height: 600,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="ring"
            style={{
              width: 600,
              height: 600,
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </div>

      {/* Particle canvas */}
      <ParticleCanvas />

      {/* Hero athlete image */}
      <div
        style={{
          position: "absolute",
          insetInlineStart: "auto",
          insetInlineEnd: 0,
          top: 0,
          width: "60%",
          height: "100%",
          zIndex: 2,
        }}
      >
        <Image
          src="/hero-athlete.png"
          alt="Elite AURA athlete in motion"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 60vw"
          style={{ objectFit: "cover", objectPosition: "top center" }}
        />
        {/* Fade gradient over image, mirrored for RTL */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: isRtl
              ? "linear-gradient(to left, #08000F 0%, rgba(8,0,15,0.6) 30%, transparent 70%)"
              : "linear-gradient(to right, #08000F 0%, rgba(8,0,15,0.6) 30%, transparent 70%)",
          }}
        />
        {/* Bottom fade */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "30%",
            background: "linear-gradient(to top, #08000F, transparent)",
          }}
        />
      </div>

      {/* Left content */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          maxWidth: 1440,
          margin: "0 auto",
          padding: "120px 64px 80px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 32,
          alignItems: "flex-start",
        }}
      >
        {/* Season label */}
        <div
          style={{
            opacity: 0,
            animation: "fade-up 0.8s ease 0.2s forwards",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-jetbrains)",
              fontSize: 11,
              color: "#C084FC",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span style={{ display: "inline-block", width: 32, height: 1, background: "#C084FC" }} />
            {t("seasonLabel")}
          </span>
        </div>

        {/* Main headline */}
        <div
          style={{
            opacity: 0,
            animation: "fade-up 0.9s ease 0.0s forwards",
          }}
        >
          <h1
            style={{
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-bebas)",
              fontSize: isRtl ? "clamp(80px, 10vw, 130px)" : "clamp(120px, 15vw, 200px)",
              lineHeight: isRtl ? 1.1 : 0.9,
              letterSpacing: isRtl ? "0" : "-0.04em",
              color: "#fff",
              margin: 0,
              textAlign: "start",
            }}
          >
            <span
              className="glow-text"
              style={{ display: "block", color: "#C084FC" }}
            >
              {t("headlineRise")}
            </span>
            <span style={{ display: "block" }}>{t("headlineBeyond")}</span>
          </h1>
        </div>

        {/* Subtext */}
        <p
          style={{
            fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
            fontSize: isRtl ? 15 : 17,
            color: "#9E9EBE",
            maxWidth: 380,
            lineHeight: 1.7,
            opacity: 0,
            animation: "fade-up 0.8s ease 0.4s forwards",
            textAlign: "start",
          }}
        >
          {t("subtext")}
        </p>

        {/* CTA buttons */}
        <div
          style={{
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            opacity: 0,
            animation: "fade-up 0.8s ease 0.6s forwards",
          }}
        >
          <a
            id="hero-shop-btn"
            href="#products"
            className="btn-glow"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "16px 36px",
              background: "#C084FC",
              color: "#08000F",
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: 2,
              transition: "all 0.3s ease",
              boxShadow: "0 0 0 rgba(192,132,252,0.5)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#F0ABFC";
              e.currentTarget.style.boxShadow = "0 0 32px rgba(192,132,252,0.6), 0 0 60px rgba(192,132,252,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#C084FC";
              e.currentTarget.style.boxShadow = "0 0 0 rgba(192,132,252,0.5)";
            }}
          >
            {t("shopNow")}
          </a>
          <a
            id="hero-explore-btn"
            href="#categories"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "16px 36px",
              background: "transparent",
              color: "#fff",
              fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-outfit)",
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: 2,
              border: "1px solid rgba(192,132,252,0.5)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#C084FC";
              e.currentTarget.style.color = "#C084FC";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(192,132,252,0.5)";
              e.currentTarget.style.color = "#fff";
            }}
          >
            {t("exploreLooks")}
          </a>
        </div>

        {/* Glassmorphism stat pills */}
        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            marginTop: 16,
            opacity: 0,
            animation: "fade-up 0.8s ease 0.8s forwards",
          }}
        >
          {[t("pill1"), t("pill2"), t("pill3")].map((stat) => (
            <div
              key={stat}
              className="glass"
              style={{
                padding: "8px 16px",
                borderRadius: 24,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#C084FC",
                  boxShadow: "0 0 8px rgba(192,132,252,0.8)",
                }}
              />
              <span
                style={{
                  fontFamily: isRtl ? "var(--font-cairo)" : "var(--font-jetbrains)",
                  fontSize: 11,
                  color: "#9E9EBE",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {stat}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-jetbrains)",
            fontSize: 9,
            color: "#9E9EBE",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          {t("scroll")}
        </span>
        <div
          style={{
            width: 1,
            height: 48,
            background: "linear-gradient(to bottom, #C084FC, transparent)",
            animation: "scroll-pulse 2s ease-in-out infinite",
          }}
        />
      </div>
    </section>
  );
}
