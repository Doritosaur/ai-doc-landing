import { create } from "zustand";
import FeaturedStory from "@/assets/featured-story.svg";

export type Story = {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    linkUrl: string;
    imageAlt?: string;
    label?: string;
    cta?: string;
    metrics?: {
        metric: string;
        description: string;
    }[];
    featured?: boolean;
}
type CustomersState = {
    stories: Story[];
    setStories: (stories: Story[]) => void;
};
const CustomerStory: Story[] = [
    {
        id: "coinbase",
        title: "Coinbase unifies developer docs with Lumina",
        description: "Scaling trust in the crypto economy requires crystal clear documentation. Lumina delivers.",
        imageUrl: FeaturedStory,
        linkUrl: "/customers/coinbase",
        metrics: [
            {
                metric: "3x",
                description: "Faster onboarding",
            },
            {
                metric: "100%",
                description: "Uptime on API docs",
            },
        ],
        featured: true,
    },
    {
        id: "openai",
        title: "OpenAI: Documenting the future of AI",
        description: "How OpenAI uses Lumina to keep their API reference pristine and up-to-date automatically.",
        imageUrl: FeaturedStory,
        linkUrl: "/customers/openai",
    },
    {
        id: "github",
        title: "GitHub Copilot meets Lumina",
        description: "Integrating documentation directly into the IDE with Lumina's advanced API.",
        imageUrl: FeaturedStory,
        linkUrl: "/customers/github",
    },
    {
        id: "stripe",
        title: "Stripe's legendary docs, powered by Lumina",
        description: "Maintaing the gold standard of developer experience with our automated tooling.",
        imageUrl: FeaturedStory,
        linkUrl: "/customers/stripe",
    },
    {
        id: "linear",
        title: "Linear: Methodical product development",
        description: "Aligning product specs with user-facing docs using Lumina sync.",
        imageUrl: FeaturedStory,
        linkUrl: "/customers/linear",
    },
    {
        id: "vercel",
        title: "Vercel: Ship fast, document faster",
        description: "Keeping edge middleware documentation in sync with rapid deployments.",
        imageUrl: FeaturedStory,
        linkUrl: "/customers/vercel",
    },
    {
        id: "supabase",
        title: "Supabase: The Open Source Firebase",
        description: "Managing massive open source contributions to documentation with Lumina moderation.",
        imageUrl: FeaturedStory,
        linkUrl: "/customers/supabase",
    },
]

export const useCustomersStore = create<CustomersState>((set) => ({
    stories: CustomerStory,
    setStories: (stories: Story[]) => set({ stories }),
}));
