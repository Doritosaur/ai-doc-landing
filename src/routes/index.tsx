import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "@/components/landing/HeroSection";
import { BackersSection } from "@/components/landing/BackersSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { EnterpriseSection } from "@/components/landing/EnterpriseSection";
import { CustomersSection } from "@/components/landing/CustomersSection";
import { CTASection } from "@/components/landing/CTASection";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div>
      <div>
        <HeroSection />
        <BackersSection />
        <FeaturesSection />
        <EnterpriseSection />
        <CustomersSection />
        <CTASection />
        <div className="h-16"></div>
      </div>
    </div>
  );
}
