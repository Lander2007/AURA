"use client";
import { useState, useEffect } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeTicker from "@/components/MarqueeTicker";
import CategoryCards from "@/components/CategoryCards";
import ProductGrid from "@/components/ProductGrid";
import FeatureBanner from "@/components/FeatureBanner";
import StatsBar from "@/components/StatsBar";
import Testimonials from "@/components/Testimonials";
import UGCGrid from "@/components/UGCGrid";
import EmailSignup from "@/components/EmailSignup";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AuthScreen from "@/components/AuthScreen";
import { useAuthStore } from "@/store/authStore";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const token = useAuthStore((s) => s.token);
  const [mounted, setMounted] = useState(false);
  useScrollReveal(token, mounted);
  const initializeAuth = useAuthStore((s) => s.initializeAuth);

  useEffect(() => {
    initializeAuth();
    setMounted(true);
  }, [initializeAuth]);

  if (!mounted) {
    return (
      <div style={{ background: "#08000F", minHeight: "100vh" }} />
    );
  }

  return (
    <AnimatePresence mode="wait">
      {!token ? (
        <motion.div
          key="auth"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <AuthScreen />
        </motion.div>
      ) : (
        <motion.div
          key="main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Navbar />
          <main>
            <HeroSection />
            <MarqueeTicker />
            <CategoryCards />
            <ProductGrid />
            <FeatureBanner />
            <StatsBar />
            <Testimonials />
            <UGCGrid />
            <EmailSignup />
          </main>
          <Footer />
          <CartDrawer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
