import { create } from "zustand";

type NavbarItem = {
    label: string;
    path: string;
};
type NavbarAction = {
    label: string;
    path: string;
    variant: "outline" | "secondary" | "default";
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
        { label: "Documentation", path: "/documentation" },
        { label: "Resources", path: "/resources" },
        { label: "Team", path: "/team" },
        { label: "Customers", path : "/customers"},
        { label: "Pricing", path : "/pricing"},
    ],
    actions: [
        { label: "Try now", path: "/contact", variant: "outline", onClick: () => console.log("Get a demo clicked") },
        { label: "Get in touch", path: "/contact", variant: "default", onClick: () => console.log("Sign up clicked") },
    ],
    setActions: (actions) => set({ actions }),
    setItems: (items) => set({ items }),
}));