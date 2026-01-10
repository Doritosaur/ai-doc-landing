import { Label } from "@/components/ui/label";
import Section from "@/components/ui/Section";
import { Switch } from "@/components/ui/switch";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { usePricingStore } from "@/store/pricing";
import { Button } from "@/components/ui/button";
import { CircleCheck } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  component: RouteComponent,
});

function RouteComponent() {
  const plans = usePricingStore((s) => s.plans);
  const setPlans = usePricingStore((s) => s.setPlans);
  const billingCycle = usePricingStore((s) => s.billingCycle);
  const selectedPlanId = usePricingStore((s) => s.selectedPlanId);
  const setBillingCycle = usePricingStore((s) => s.setBillingCycle);
  const selectPlan = usePricingStore((s) => s.selectPlan);
  const faqs = usePricingStore((s) => s.faqs);
  useEffect(() => {
    if (!plans || plans.length === 0) {
      setPlans(plans);
    }
  }, [plans, plans.length, setPlans]);

  return (
    <Section classNames="pricing-box mt-20">
      <div className="grid grid-cols-1 gap-4">
        <div className="flex align-center justify-center">
          <div className="max-w-[480px]">
            <h1 className="text-4xl text-center font-extrabold tracking-tight">
              Pricing on your terms
            </h1>
          </div>
        </div>
        <div className="flex align-center justify-center">
          <div className="max-w-[480px]">
            <h3 className="text-md text-center tracking-tight text-muted-foreground">
              Get started for free with a 14 day trial. No credit card required.
            </h3>
          </div>
        </div>

        <div className="flex items-center justify-center mt-12 space-x-2">
          <Label htmlFor="price-mode">Monthly</Label>
          <Switch
            id="price-mode"
            checked={billingCycle === "yearly"}
            onCheckedChange={(v: boolean | "on" | "off") =>
              setBillingCycle(v ? "yearly" : "monthly")
            }
          />
          <Label htmlFor="price-mode">Yearly</Label>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-12">
        {plans.map((p) => (
          <div
            key={p.id}
            className={`border rounded-md min-h-[420px] ${selectedPlanId === p.id ? "border-primary" : ""}`}
          >
            <div className="pricing-box p-6 gap-6 flex flex-col h-full">
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold">{p.name}</span>
                {p.featured && (
                  <span className="ml-2 text-sm text-primary">Popular</span>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-medium text-2xl">
                  {billingCycle === "monthly"
                    ? `$${p.priceMonthly}`
                    : `$${p.priceYearly}`}
                </span>
                <span className="text-muted-foreground">
                  {billingCycle === "monthly" ? "/mo" : "/yr"}
                </span>
                <span className="text-muted-foreground">{p.description}</span>
              </div>
              <hr className="border border-t h-0 my-2" />
              <ul className="flex-1 space-y-2 text-sm text-muted-foreground">
                {(p.features || []).map((f, i) => (
                  <li key={i} className="flex items-center space-x-2">
                    <CircleCheck size={16} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <Button
                  variant="outline"
                  className="w-full px-4 py-2"
                  onClick={() => {
                    selectPlan(p.id);
                  }}
                >
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="faq-box mt-20 mb-20">
        <h2 className="text-md text-primary font-mono font-semibold mb-4 text-center">
          FAQ
        </h2>
        <div className="grid gap-3">
          {(faqs || []).map((f, i) => (
            <details
              key={i}
              className="bg-background/5 p-4 rounded-md border border-border transition-colors duration-150"
            >
              <summary className="cursor-pointer list-none font-medium">
                {f.q}
              </summary>
              <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
