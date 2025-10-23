import { memo } from "react";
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

  return (
    <nav className="top-0 left-0 w-full z-20 mt-0">
      <div className="flex items-center justify-center h-16 px-4 sm:px-12 border-solid border-gray-200 transition-colors duration-300">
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
            LOGO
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
          <div className="hidden sm:flex space-x-8">
            {items.map((item) => (
              <Link
                to={item.path}
                key={item.label}
                className={`font-semibold transition-colors cursor-pointer ${
                  activeLink === item.label
                    ? "text-primary"
                    : "hover:text-primary"
                }`}
                onClick={() => setActiveLink(item.label)}
              >
                {item.label}
              </Link>
            ))}
          </div>
            <div className="hidden sm:flex items-center space-x-4">
              {useNavbarStore((s) => s.actions).map((action) => (
              <Button
                key={action.label}
                variant={action.variant}
                onClick={action.onClick}
              >
                {action.label}
              </Button>
              ))}
            </div>
        </div>
      </div>

      <div
        className={`sm:hidden fixed left-0 right-0 top-16 z-40
    transition-all duration-300 ease-in-out
    ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
  `}
        style={{ minHeight: "calc(100vh - 4rem)" }}
      >
        <div
          className="absolute inset-0 bg-background transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
        <div
          className={`
      relative w-full z-50
      transform origin-top
      transition-all duration-300 ease-in-out
      ${isOpen ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0 pointer-events-none"}
      bg-background backdrop-blur-md
    `}
        >
          <div className="flex flex-col items-center py-4 space-y-4">
            {items.map((item) => (
              <Link
                to={item.path}
                key={item.label}
                className={`font-semibold text-lg transition-colors cursor-pointer ${
                  activeLink === item.label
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
            {useNavbarStore((s) => s.actions).map((action) => (
              <Button
              key={action.label}
              variant={action.variant}
              className="w-full max-w-xs"
              onClick={action.onClick}
              >
              {action.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
});

export default Navbar;
