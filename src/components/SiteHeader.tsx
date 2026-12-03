"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    function handleResize() {
      if (window.innerWidth > 820) {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === "undefined") {
      setActiveSection("");
      return;
    }

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <header className="top">
      <div className="wrap header-inner">
        <Link className="mark" href="/#top" onClick={() => setMenuOpen(false)}>
          VYRON<span className="mark-dot">.</span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary sections">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (isHome && activeSection === item.sectionId) ||
              (!isHome &&
                item.sectionId === "work" &&
                pathname.startsWith("/projects"));
            return (
              <Link
                key={item.sectionId}
                href={item.href}
                className={isActive ? "on" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <Link href="/#connect" className="header-cta">
            Get in touch
          </Link>
          <button
            type="button"
            className="text-control menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className="mobile-nav"
        data-open={menuOpen ? "true" : "false"}
        aria-label="Mobile sections"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = isHome && activeSection === item.sectionId;
          return (
            <Link
              key={item.sectionId}
              href={item.href}
              className={isActive ? "on" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
