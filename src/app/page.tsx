"use client";

import Header from "./components/Header";
import Hero from "./components/Hero";
import ServiceTabs from "./components/ServicesTabs";
import Features from "./components/Features";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import FloatingButton from "./components/FloatingButton";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <Hero />
      <ServiceTabs />
      <Features />
      <CTA />
      <Footer />
      <FloatingButton />
    </div>
  );
}
