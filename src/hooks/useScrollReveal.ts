"use client";
import { useEffect } from "react";
import { useFilterStore } from "@/store/filterStore";
import { useLocale } from "next-intl";

export function useScrollReveal(token: string | null, mounted: boolean) {
  const activeCategory = useFilterStore((s) => s.activeCategory);
  const locale = useLocale();

  useEffect(() => {
    if (!mounted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [token, activeCategory, locale, mounted]);
}
