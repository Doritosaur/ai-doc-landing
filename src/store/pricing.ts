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
    id: "hobby",
    name: "Hobby",
    description: "For individuals",
    priceMonthly: 0,
    priceYearly: 0,
    features: ["Basic features"],
  },
  {
    id: "pro",
    name: "Pro",
    description: "For teams and professionals",
    priceMonthly: 29,
    priceYearly: 290,
    features: ["All Hobby features", "Team seats", "Priority support"],
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For large organisations",
    priceMonthly: 99,
    priceYearly: 990,
    features: ["SLA", "Dedicated support", "Custom integrations"],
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
  selectedPlanId: "pro",
  isCheckoutOpen: false,

  faqs: defaultFaqs,

  setPlans: (plans) => set({ plans }),
  setBillingCycle: (c) => set({ billingCycle: c }),
  toggleBillingCycle: () =>
    set((s) => ({ billingCycle: s.billingCycle === "monthly" ? "yearly" : "monthly" })),
  selectPlan: (id) => set({ selectedPlanId: id }),
  setFaqs: (faqs) => set({ faqs }),
}));