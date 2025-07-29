"use client";

type Props = {
  className?: string;
  navLinks: React.ReactNode | React.ReactNode[];
};

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import ThemeSwitcher from "./ThemeSwitcher";
import LangSwitcher from "./LangSwitcher";

export default function MobileMenu({ className, navLinks }: Props) {
  const [open, setOpen] = useState(false);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    let root = document.getElementById("mobile-menu-portal-root");
    if (!root) {
      root = document.createElement("div");
      root.id = "mobile-menu-portal-root";
      document.body.appendChild(root);
    }
    setPortalRoot(root);
    return () => {
      // Optionally, clean up the portal root if you want to remove it when component unmounts
      // document.body.removeChild(root);
    };
  }, []);

  return (
    <>
      <Button
        size="icon"
        className={cn(
          `border-border bg-card hover:bg-primary/10 flex items-center justify-center rounded-lg border p-2 shadow-sm transition md:hidden`,
          className,
        )}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <X className="text-primary" />
        ) : (
          <Menu className="text-primary" />
        )}
      </Button>
      {open &&
        portalRoot &&
        createPortal(
          <div
            key={open ? "open" : "closed"}
            className="bg-background/95 animate-in fade-in slide-in-from-right fixed inset-0 z-50 flex flex-col backdrop-blur-sm duration-300"
          >
            <div className="flex justify-end p-4">
              <button
                className="border-border bg-card hover:bg-primary/10 flex items-center justify-center rounded-lg border p-2 shadow-sm"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <X className="text-primary size-6" />
              </button>
            </div>
            <div className="flex justify-center gap-4 py-2">
              <ThemeSwitcher />
              <LangSwitcher />
            </div>
            <nav
              className="animate-in fade-in slide-in-from-bottom flex flex-1 flex-col items-center justify-center gap-6 duration-300"
              onClick={(e) => {
                const target = e.target as HTMLElement;
                if (target.tagName === "A") {
                  setOpen(false);
                }
              }}
            >
              {navLinks}
            </nav>
          </div>,
          portalRoot,
        )}
    </>
  );
}
