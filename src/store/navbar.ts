import { create } from "zustand";

type NavbarItem = {
    label: string;
    path: string;
};
type NavbarAction = {
    label: string;
    path: string;
    variant: "outline" | "secondary" | "default" | "primary";
    onClick: () => void;
}

type NavbarState = {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    activeLink: string;
    setActiveLink: (link: string) => void;
    items: NavbarItem[];
    setItems: (items: NavbarItem[]) => void;
    actions: NavbarAction[];
    setActions: (actions: NavbarAction[]) => void;
};

export const useNavbarStore = create<NavbarState>((set) => ({
    isOpen: false,
    setIsOpen: (isOpen) => set({ isOpen }),
    activeLink: "Home",
    setActiveLink: (link) => set({ activeLink: link }),
    items: [
        { label: "Documentation", path: "https://github.com/amanneox/landing-001/tree/main#readme" },
        //   { label: "Team", path: "/" },
        { label: "Customers", path: "/customers" },
        { label: "Pricing", path: "/pricing" },
        { label: "Github", path: "https://github.com/amanneox/landing-001" },
    ],
    actions: [
        { label: "Contact sales", path: "/contact", variant: "outline", onClick: () => console.log("Get a demo clicked") },
        { label: "Start for free", path: "/contact", variant: "primary", onClick: () => console.log("Sign up clicked") },
    ],
    setActions: (actions) => set({ actions }),
    setItems: (items) => set({ items }),
}));