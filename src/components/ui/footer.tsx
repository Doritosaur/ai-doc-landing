import { memo } from "react";
import ReactLogo from "@/assets/react.svg";
import { Button } from "./button";
import X from "@/assets/x.svg";
import Github from "@/assets/github.svg";
const Footer = memo(() => {
  return (
    <footer className="w-full border bg-accent py-4">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-2 gap-4 mb-4 border-b border-muted space-y-6">
          <div className="logo-box">
            <img
              src={ReactLogo}
              alt="React Logo"
              width={28}
              height={28}
              className="mr-2"
            />
          </div>
          <div className="social-box ml-auto">
            <div className="grid gap-2 grid-cols-2">
              <div>
                <Button variant="outline" size="icon" aria-label="Submit">
                  <img width={16} height={16} src={X} alt="x-icon" />
                </Button>
              </div>
              <div>
                <Button variant="outline" size="icon" aria-label="Submit">
                  <img width={16} height={16} src={Github} alt="github-icon" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        <p className="text-center text-sm">
          &copy; {new Date().getFullYear()} Your Company Name. Inc.
        </p>
      </div>
    </footer>
  );
});

export default Footer;
