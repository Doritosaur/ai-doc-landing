import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";

import { HeroSection } from "@/components/landing/HeroSection";
import { BackersSection } from "@/components/landing/BackersSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { EnterpriseSection } from "@/components/landing/EnterpriseSection";
import { CustomersSection } from "@/components/landing/CustomersSection";
import { CTASection } from "@/components/landing/CTASection";

import { ParticleBackground, GradientOrbs, GridBackground } from "@/components/animations/ParticleBackground";
import { ScrollProgress, ScrollIndicator } from "@/components/animations/ScrollProgress";
import { CursorFollower } from "@/components/animations/CursorFollower";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <motion.div 
      className="relative min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Global Effects */}
      <ScrollProgress />
      <ScrollIndicator />
      <CursorFollower />
      
      {/* Background Effects */}
      <GridBackground />
      <GradientOrbs />
      <ParticleBackground />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        <BackersSection />
        <FeaturesSection />
        <EnterpriseSection />
        <CustomersSection />
        <CTASection />
      </main>

      {/* Spacer for footer */}
      <div className="h-16" />
    </motion.div>
  );
}
