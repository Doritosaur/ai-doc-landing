import { create } from "zustand";

export type PricingPlan = {
  id: string;
  name: string;
  description?: string;
  priceMonthly: number;
  priceYearly: number;
  features?: string[];
  featured?: boolean;
};

export type FAQItem = {
  q: string;
  a: string;
};

type PricingState = {
  plans: PricingPlan[];
  billingCycle: "monthly" | "yearly";
  selectedPlanId?: string;
  isCheckoutOpen: boolean;

  faqs: FAQItem[];

  setPlans: (plans: PricingPlan[]) => void;
  setBillingCycle: (c: "monthly" | "yearly") => void;
  toggleBillingCycle: () => void;
  selectPlan: (id?: string) => void;
  setFaqs: (faqs: FAQItem[]) => void;
};

const defaultPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For side projects",
    priceMonthly: 0,
    priceYearly: 0,
    features: ["Community support", "1 Knowledge Base", "Basic AI Indexing"],
  },
  {
    id: "growth",
    name: "Growth",
    description: "For scaling teams",
    priceMonthly: 49,
    priceYearly: 490,
    features: ["Everything in Starter", "5 Knowledge Bases", "API Access", "Prioritized Support"],
    featured: true,
  },
  {
    id: "scale",
    name: "Scale",
    description: "For large organizations",
    priceMonthly: 199,
    priceYearly: 1990,
    features: ["Everything in Growth", "Unlimited Knowledge Bases", "SSO & SAML", "Dedicated Success Manager"],
  },
];

const defaultFaqs: FAQItem[] = [
  {
    q: "Is there a free trial?",
    a: "Yes — all plans include a 14-day free trial. You can cancel anytime during the trial without being charged.",
  },
  {
    q: "Can I switch plans later?",
    a: "Absolutely. You can upgrade or downgrade your plan at any time from your account settings. Billing will be prorated where applicable.",
  },
  {
    q: "Do you offer discounts for yearly billing?",
    a: "Yes — choosing yearly billing applies a discount (check the pricing cards for exact savings).",
  },
];

export const usePricingStore = create<PricingState>((set) => ({
  plans: defaultPlans,
  billingCycle: "monthly",
  selectedPlanId: "growth",
  isCheckoutOpen: false,

  faqs: defaultFaqs,

  setPlans: (plans) => set({ plans }),
  setBillingCycle: (c) => set({ billingCycle: c }),
  toggleBillingCycle: () =>
    set((s) => ({ billingCycle: s.billingCycle === "monthly" ? "yearly" : "monthly" })),
  selectPlan: (id) => set({ selectedPlanId: id }),
  setFaqs: (faqs) => set({ faqs }),
}));