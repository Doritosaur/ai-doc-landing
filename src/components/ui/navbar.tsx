import { memo, useEffect } from "react";
import { Button } from "./button";
import { useNavbarStore } from "@/store/navbar";
import ReactLogo from "@/assets/react.svg";
import { Link } from "@tanstack/react-router";

const Navbar = memo(() => {
  const items = useNavbarStore((s) => s.items);
  const activeLink = useNavbarStore((s) => s.activeLink);
  const setActiveLink = useNavbarStore((s) => s.setActiveLink);
  const isOpen = useNavbarStore((s) => s.isOpen);
  const setIsOpen = useNavbarStore((s) => s.setIsOpen);
  const actions = useNavbarStore((s) => s.actions);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
  }, [isOpen]);

  return (
    <nav className="top-0 left-0 w-full z-20 mt-0">
      <div className="flex items-center justify-center h-16 px-4 sm:px-12 transition-colors duration-300">
        <div className="w-full max-w-5xl flex items-center justify-between mx-auto">

          <Link to="/">
            <div className="flex items-center font-bold text-xl tracking-wide mr-1 cursor-pointer select-none">
              <img
                src={ReactLogo}
                alt="React Logo"
                width={28}
                height={28}
                className="mr-2"
              />
              Lumina
            </div>
          </Link>
          <button
            className="sm:hidden flex justify-center items-center w-8 h-8"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            <span className="text-4xl">
              <i
                className={`icon-moon ${isOpen ? "icon-close" : "icon-menu"}`}
              ></i>
            </span>
          </button>
          <div className="hidden sm:flex space-x-2">
            {items.map((item) => (
              <Link
                to={item.path}
                key={item.label}
                target={item.path.startsWith("http") ? "_blank" : undefined}
                rel={item.path.startsWith("http") ? "noreferrer" : undefined}
                className={`transition-colors cursor-pointer py-1 rounded-full px-3 ${activeLink === item.label
                  ? ""
                  : "hover:bg-muted"
                  }`}
                onClick={() => setActiveLink(item.label)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="hidden sm:flex items-center space-x-4 cursor-pointer">
            {actions.map((action) => (
              <Link to={action.path} key={action.label}>
                <Button
                  key={action.label}
                  variant={action.variant}
                  onClick={action.onClick}
                >
                  {action.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div
        className={`sm:hidden fixed inset-0 z-40 transition-opacity duration-300 ease-in-out
          ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
      >
        <div
          className="absolute inset-0 bg-black/40 transition-opacity"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
        <div
          className={`
            fixed left-0 top-0 h-full w-4/5 max-w-sm
            bg-background shadow-lg z-50
            transform transition-transform duration-300 ease-in-out
            ${isOpen ? "translate-x-0" : "-translate-x-full"}
            flex flex-col justify-between
          `}
        >
          <div className="flex flex-col items-start p-6 space-y-6">
            {items.map((item) => (
              <Link
                to={item.path}
                key={item.label}
                target={item.path.startsWith("http") ? "_blank" : undefined}
                rel={item.path.startsWith("http") ? "noreferrer" : undefined}
                className={`font-semibold text-lg transition-colors cursor-pointer ${activeLink === item.label
                  ? "text-primary"
                  : "hover:text-primary"
                  }`}
                onClick={() => {
                  setActiveLink(item.label);
                  setIsOpen(false);
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="p-6 space-y-4 border-t border">
            {actions.map((action) => (
              <Link to={action.path} key={action.label}>
                <Button
                  key={action.label}
                  variant={action.variant}
                  className="w-full"
                  onClick={action.onClick}
                >
                  {action.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
});

export default Navbar;
