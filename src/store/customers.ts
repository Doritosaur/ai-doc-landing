import { create } from "zustand";

type Story = {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    linkUrl: string;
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
        title: "Learn how Coinbase builds AI-native developer experiences with XYZ",
        description: "Discover how Coinbase leverages XYZ to create seamless AI-native developer experiences, enhancing productivity and innovation.",
        imageUrl: "/assets/customers/coinbase-story.png",
        linkUrl: "/customers/coinbase",
        metrics: [
            {
                metric: "+50x",
                description: "Faster deployment time",
            },
            {
                metric: "12+",
                description: "Products serviced including Base, and Coinbase Wallet",
            },
        ],
        featured: true,
    },
    {
        id: "openai",
        title: "How OpenAI Accelerates Developer Onboarding with XYZ",
        description: "See how OpenAI uses XYZ to streamline developer onboarding, making it easier for new team members to get up to speed quickly.",
        imageUrl: "/assets/customers/openai-story.png",
        linkUrl: "/customers/openai",
    },
    {
        id: "github",
        title: "GitHub's Journey to Enhanced Documentation with XYZ",
        description: "Explore how GitHub improved its documentation process using XYZ, resulting in clearer and more accessible resources for developers.",
        imageUrl: "/assets/customers/github-story.png",
        linkUrl: "/customers/github",
    },
    {
        id: "new_customer",
        title: "New Customer's Journey with XYZ",
        description: "Discover how our new customer successfully integrated XYZ into their workflow, resulting in significant improvements.",
        imageUrl: "/assets/customers/new-customer-story.png",
        linkUrl: "/customers/new_customer",
    },
    {
        id: "another_customer",
        title: "Another Customer's Journey with XYZ",
        description: "Learn how another customer benefited from using XYZ in their development process.",
        imageUrl: "/assets/customers/another-customer-story.png",
        linkUrl: "/customers/another_customer",
    },
    {
        id: "third_customer",
        title: "Third Customer's Journey with XYZ",
        description: "See the positive impact XYZ had on our third customer's development workflow.",
        imageUrl: "/assets/customers/third-customer-story.png",
        linkUrl: "/customers/third_customer",
    },
    {
        id: "fourth_customer",
        title: "Fourth Customer's Journey with XYZ",
        description: "Find out how our fourth customer enhanced their development process with XYZ.",
        imageUrl: "/assets/customers/fourth-customer-story.png",
        linkUrl: "/customers/fourth_customer",
    }
]

export const useCustomersStore = create<CustomersState>((set) => ({
    stories: CustomerStory,
    setStories: (stories: Story[]) => set({ stories }),
}));
